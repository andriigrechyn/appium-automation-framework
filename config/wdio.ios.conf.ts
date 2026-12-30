import { config as shared, appPath } from './wdio.shared.conf.js';

// Find simulator names with: xcrun simctl list devices available
const deviceName = process.env.IOS_DEVICE_NAME ?? 'iPhone 18 Pro Max';
const platformVersion = process.env.IOS_PLATFORM_VERSION ?? '27.2';

export const config: WebdriverIO.Config = {
  ...shared,

  capabilities: [
    {
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': deviceName,
      ...(platformVersion ? { 'appium:platformVersion': platformVersion } : {}),
      // Simulator builds are .app folders (not .ipa)
      'appium:app': appPath('IOS_APP', 'apps/ios/native-demo.app'),
      'appium:newCommandTimeout': 240,
      'appium:wdaLaunchTimeout': 120_000,
      'appium:autoAcceptAlerts': false,
    },
  ],
};