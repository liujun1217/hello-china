import Foundation
import Capacitor
import StoreKit

@objc(StoreKitIAPPlugin)
public class StoreKitIAPPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "StoreKitIAPPlugin"
    public let jsName = "HelloChinaIAP"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "products", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "purchase", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "finish", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "restore", returnType: CAPPluginReturnPromise)
    ]

    private var pendingTransactions: [UInt64: Transaction] = [:]
    private var productCache: [String: Product] = [:]

    private let productIds: Set<String> = [
        "com.hellochina.app.pass.day1.v2",
        "com.hellochina.app.pass.day7.v2",
        "com.hellochina.app.pass.day30.v2"
    ]

    private func planFor(_ productId: String) -> String {
        switch productId {
        case "com.hellochina.app.pass.day1.v2": return "day"
        case "com.hellochina.app.pass.day7.v2": return "week"
        case "com.hellochina.app.pass.day30.v2": return "month"
        default: return ""
        }
    }

    @objc func products(_ call: CAPPluginCall) {
        Task {
            do {
                let products = try await Product.products(for: Array(productIds))
                for product in products {
                    productCache[product.id] = product
                }
                let payload = products.map { product -> [String: Any] in
                    [
                        "productId": product.id,
                        "plan": planFor(product.id),
                        "displayName": product.displayName,
                        "description": product.description,
                        "displayPrice": product.displayPrice
                    ]
                }
                call.resolve(["products": payload])
            } catch {
                call.reject("Unable to load products", "products_failed", error)
            }
        }
    }

    @objc func purchase(_ call: CAPPluginCall) {
        guard let plan = call.getString("plan"),
              let productId = call.getString("productId"),
              productIds.contains(productId) else {
            call.reject("Unknown product", "invalid_product")
            return
        }
        Task {
            do {
                let product: Product
                if let cached = productCache[productId] {
                    product = cached
                } else {
                    let products = try await Product.products(for: [productId])
                    guard let fetched = products.first else {
                        call.reject("Product unavailable", "product_unavailable")
                        return
                    }
                    productCache[productId] = fetched
                    product = fetched
                }
                let result = try await product.purchase()
                switch result {
                case .success(let verification):
                    if case .verified(let transaction) = verification {
                        pendingTransactions[transaction.id] = transaction
                        call.resolve([
                            "transactionId": String(transaction.id),
                            "productId": transaction.productID,
                            "plan": planFor(transaction.productID),
                            "jws": verification.jwsRepresentation
                        ])
                    } else {
                        call.reject("Transaction could not be verified", "unverified_transaction")
                    }
                case .pending:
                    call.reject("Purchase is pending approval", "purchase_pending")
                case .userCancelled:
                    call.reject("Purchase cancelled", "purchase_cancelled")
                @unknown default:
                    call.reject("Purchase did not complete", "purchase_failed")
                }
            } catch {
                call.reject("Purchase failed", "purchase_failed", error)
            }
        }
    }

    @objc func finish(_ call: CAPPluginCall) {
        guard let raw = call.getString("transactionId"), let idValue = UInt64(raw) else {
            call.reject("Missing transaction id", "missing_transaction")
            return
        }
        Task {
            if let transaction = pendingTransactions.removeValue(forKey: idValue) {
                await transaction.finish()
                call.resolve()
                return
            }
            for await result in Transaction.all {
                guard case .verified(let transaction) = result else { continue }
                if transaction.id == idValue {
                    await transaction.finish()
                    call.resolve()
                    return
                }
            }
            call.reject("Transaction not found", "transaction_not_found")
        }
    }

    @objc func restore(_ call: CAPPluginCall) {
        Task {
            do {
                try await AppStore.sync()
                var items: [[String: Any]] = []
                for await result in Transaction.currentEntitlements {
                    guard case .verified(let transaction) = result else { continue }
                    guard productIds.contains(transaction.productID),
                          transaction.revocationDate == nil else { continue }
                    items.append([
                        "transactionId": String(transaction.id),
                        "productId": transaction.productID,
                        "plan": planFor(transaction.productID),
                        "jws": result.jwsRepresentation
                    ])
                }
                call.resolve(["transactions": items])
            } catch {
                call.reject("Restore failed", "restore_failed", error)
            }
        }
    }
}
