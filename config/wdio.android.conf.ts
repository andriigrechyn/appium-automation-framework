import { config as shared, appPath } from './wdio.shared.conf.js';

// Find AVD names with: emulator -list-avds
const avdName = process.env.ANDROID_AVD ?? 'Medium_Phone_API_37.0';

export const config: WebdriverIO.Config = {
  ...shared,

  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': avdName,
      'appium:avd': avdName, // Appium boots this emulator if it isn't running
      'appium:avdLaunchTimeout': 180_000,
      'appium:app': appPath('ANDROID_APP', 'apps/android/native-demo.apk'),
      'appium:autoGrantPermissions': true,
      'appium:newCommandTimeout': 240,
    },
  ],
};