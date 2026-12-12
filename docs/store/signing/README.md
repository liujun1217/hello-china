# Codemagic iOS signing fix

Error:

```text
No matching profiles found for bundle identifier
"com.hellocn.HelloChina" and distribution type "app_store"
```

Cause: the Apple Developer account currently has **0 distribution certificates and 0 provisioning profiles**. Codemagic cannot find an App Store profile to install.

The current App Store Connect API key can read certificates/profiles but cannot create them (403). Create them once in the Apple Developer portal, then upload them to Codemagic.

## 1. Create the distribution certificate

Open:

https://developer.apple.com/account/resources/certificates/add

Choose:

```text
Apple Distribution
```

Upload this CSR:

```text
docs/store/signing/ChinaTravel-Distribution.certSigningRequest
```

Do **not** let Apple generate a new CSR — the private key for this CSR is already saved and is required later.

Download the generated `.cer` file.

## 2. Create the App Store provisioning profile

Open:

https://developer.apple.com/account/resources/profiles/add

Choose:

```text
App Store
```

Then:

```text
App ID: com.hellocn.HelloChina
Certificate: the Apple Distribution certificate you just created
Profile name: China Travel App Store
```

Download the `.mobileprovision` file.

## 3. Convert the certificate to .p12

Send the downloaded `.cer` and `.mobileprovision` back, or run:

```bash
openssl x509 -inform DER -in distribution.cer -out distribution.pem
openssl pkcs12 -export \
  -out ChinaTravel-Distribution.p12 \
  -inkey ios_distribution.key \
  -in distribution.pem \
  -passout pass:YOUR_PASSWORD
```

The private key is at:

```text
.signing/ios_distribution.key
```

Do not commit or share the `.key` or `.p12`.

## 4. Upload to Codemagic

Codemagic → Team settings → **Code signing identities**:

```text
iOS certificates
  → Add certificate
  → ChinaTravel-Distribution.p12
  → password

Provisioning profiles
  → Add profile
  → ChinaTravel_AppStore.mobileprovision
```

Then rerun the iOS workflow. `ios_signing` in `codemagic.yaml` already points to:

```yaml
bundle_identifier: com.hellocn.HelloChina
distribution_type: app_store
```

## Alternative: Admin API key

If you create a new App Store Connect API key with **Admin** access, Codemagic can create the certificate and profile automatically with:

```bash
app-store-connect fetch-signing-files "com.hellocn.HelloChina" \
  --type IOS_APP_STORE --create
```

The current key is not allowed to do this.
