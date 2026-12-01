# iOS / App Store 打包

iOS 工程已加入 `ios/App`，但 **Windows 不能编译 IPA**。iOS 包必须在 macOS + Xcode 环境构建，并使用 Apple Developer 证书签名。

## 当前工程状态

- [x] Capacitor iOS 工程已生成
- [x] Web 资源已同步到 `ios/App/App/public`
- [x] Bundle ID：`com.hellochina.app`
- [x] 版本：`1.10 (11)`
- [x] 麦克风权限说明
- [x] 语音识别权限说明
- [x] 原生语音识别插件
- [x] 原生 TTS 插件
- [ ] IPA 构建（需要 macOS）
- [ ] Apple 签名证书 / Provisioning Profile
- [ ] iOS 内购 StoreKit（当前未实现，iOS 订阅购买暂不可用）

## Mac 环境要求

- macOS 14+
- Xcode 15+
- CocoaPods
- Apple Developer Program 账号
- 已创建 App ID：`com.hellochina.app`

```bash
brew install cocoapods
```

## 构建步骤

```bash
cd hello-china
pnpm install
node tools/build-web.mjs
npx cap sync ios
cd ios/App
pod install
open App.xcworkspace
```

在 Xcode 中：

1. 选择 `App` target
2. Signing & Capabilities → 选择 Team
3. 确认 Bundle Identifier 为 `com.hellochina.app`
4. 真机测试或 Archive
5. Product → Archive → Distribute App → App Store Connect

## 命令行打包

先准备 Team ID：

```bash
export TEAM_ID=你的10位TeamID
bash tools/build-ios.sh
```

输出：

```text
build/ios/ipa/App.ipa
```

`ExportOptions.plist` 位于 `ios/App/ExportOptions.plist`，脚本会复制到 `build/ios` 并写入 Team ID。

## 重要配置

### API 地址

iOS 原生壳会使用：

```text
http://47.110.233.171/hello-china
```

服务端已允许：

```text
capacitor://localhost
```

### ATS

当前 `Info.plist` 使用：

```xml
<key>NSAppTransportSecurity</key>
<dict>
  <key>NSAllowsArbitraryLoads</key>
  <true/>
</dict>
```

这是为了开发期访问 HTTP API。正式上架前建议：

1. 给 API 配置 HTTPS 域名和有效证书
2. 删除 `NSAllowsArbitraryLoads`
3. 只保留具体的 HTTPS 域名

### 语音权限

已加入：

- `NSMicrophoneUsageDescription`
- `NSSpeechRecognitionUsageDescription`

## iOS 内购

当前 iOS 订阅购买尚未接入 StoreKit。需要：

- App Store Connect 创建 3 个自动续期订阅商品
- `com.hellochina.day` / `week` / `month`
- 实现 StoreKit 2 的 `HelloChinaIAP` 桥接
- 服务端验证 Apple 收据

在此之前，iOS 上只能使用 App 的其他功能，不能完成订阅购买。
