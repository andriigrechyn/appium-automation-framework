# Cross-Platform Mobile Automation Framework

A cross-platform mobile test automation framework built with **WebdriverIO**, **Appium**, **TypeScript**, and **Mocha**. The framework supports native Android and iOS application testing with reusable Page Objects and platform-specific configurations.

## Tech Stack

- **WebdriverIO 10** – Automation framework
- **Appium 4** – Mobile automation server
- **TypeScript** – Type-safe test implementation
- **Mocha** – Test runner
- **Appium UiAutomator2** – Android automation driver
- **Appium XCUITest** – iOS automation driver
- **Allure** – Test reporting

## Project Structure

```text
.
├── apps/                       # Local application binaries (not committed)
│   ├── android/
│   └── ios/
├── config/
│   ├── wdio.shared.conf.ts     # Shared WebdriverIO configuration
│   ├── wdio.android.conf.ts    # Android capabilities and configuration
│   └── wdio.ios.conf.ts        # iOS capabilities and configuration
├── test/
│   ├── pageobjects/
│   │   ├── base.page.ts        # Shared mobile interaction helpers
│   │   └── login.page.ts       # Login screen Page Object
│   └── specs/
│       └── login.spec.ts       # Login test scenarios
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Prerequisites

- Node.js 24 or compatible supported version
- Java JDK 17
- Android Studio and Android SDK (for Android testing)
- Xcode and iOS Simulator (for iOS testing; macOS required)
- Appium 4
- Appium UiAutomator2 driver
- Appium XCUITest driver

Install Appium and its platform drivers:

```bash
npm install -g appium
appium driver install uiautomator2
appium driver install xcuitest
```

Verify installed drivers:

```bash
appium driver list --installed
```

## Installation

Clone the repository:

```bash
git clone https://github.com/andriigrechyn/appium-automation-framework.git
cd appium-automation-framework
```

Install dependencies:

```bash
npm install
```

## Application Setup

Application binaries are intentionally excluded from version control. Provide compatible Android and iOS builds of the WebdriverIO Native Demo App.

Expected default locations:

```text
apps/
├── android/
│   └── native-demo.apk
└── ios/
    └── native-demo.app/
```

Alternatively, configure custom application paths using environment variables:

```bash
export ANDROID_APP="/absolute/path/to/application.apk"
export IOS_APP="/absolute/path/to/application.app"
```

These variables override the default application paths in the platform configurations.

**Note:** The iOS `.app` must be a simulator-compatible build, not a physical-device `.ipa` package.

## Device Configuration

### Android

Create or start an Android Virtual Device (AVD).

List available AVDs:

```bash
emulator -list-avds
```

The default configuration uses:

```text
Medium_Phone_API_37.0
```

Override the default AVD name:

```bash
export ANDROID_AVD="Your_AVD_Name"
```

The Appium configuration can launch the specified emulator automatically.

### iOS

List available simulators:

```bash
xcrun simctl list devices available
```

The default configuration uses:

```text
Device: iPhone 18 Pro Max
iOS Version: 27.2
```

Override the simulator settings:

```bash
export IOS_DEVICE_NAME="Your Simulator Name"
export IOS_PLATFORM_VERSION="Your iOS Version"
```

## Running Tests

Run the Android test suite:

```bash
npm run test:android
```

Run the iOS test suite:

```bash
npm run test:ios
```

Run TypeScript type checking:

```bash
npx tsc --noEmit
```

WebdriverIO manages the Appium server lifecycle through its Appium service configuration. A separate manually started Appium server is not required when executing tests through these npm scripts.

## Current Test Coverage

| Test scenario | Expected result |
|---|---|
| Login with valid credentials | Successful login confirmation |
| Login with invalid email | Email validation message displayed |
| Login with short password | Password validation message displayed |

The same test scenarios execute on Android and iOS using shared Page Objects and platform-specific element strategies where necessary.

## Test Reporting

The framework uses the Allure reporter to collect test execution results.

Results are generated in:

```text
allure-results/
```

Screenshots are captured automatically when a test fails.

To generate and open an Allure report, install the Allure CLI and run:

```bash
allure generate allure-results --clean
allure open allure-report
```

## Framework Design

- **Page Object Model:** Screen-specific locators and interactions are encapsulated in reusable Page Objects.
- **Shared configuration:** Common WebdriverIO settings are maintained separately from platform-specific capabilities.
- **Cross-platform implementation:** Shared test scenarios run against Android and iOS.
- **Environment-based configuration:** Application paths and device settings can be overridden without modifying source files.
- **Failure diagnostics:** Screenshots are captured for failed tests and collected through Allure.

## Planned Improvements

- Expand test coverage across additional application workflows.
- Add reusable platform-aware gestures and navigation helpers.
- Improve test data management and configuration.
- Integrate Android and iOS execution into CI/CD pipelines.
- Publish execution reports and failure artifacts through CI.

---

**Author:** Andrii Grechyn