
## ?? iOS Installation Guide

### Prerequisites:
1. **Xcode** installed on a macOS machine.
2. **Apple Developer Account** (for TestFlight or App Store distribution).

### Method 1: Using Xcode
1. Open the project in Xcode.
2. Select a scheme and target device.
3. Click the Run button to build and install on a connected iOS device.

### Method 2: TestFlight Distribution
1. Archive the build in Xcode (Product ? Archive).
2. Upload the archive to App Store Connect.
3. Distribute via TestFlight for beta testing.

### Method 3: Ad Hoc Distribution
1. Create an Ad Hoc provisioning profile in Apple Developer Portal.
2. Export the IPA file from Xcode (Product ? Archive ? Distribute App).
3. Install the IPA on devices via email or a website.
