import path from 'node:path';

const rootDir = process.cwd();

/** Resolve an app path from an env var, falling back to a default under /apps. */
export const appPath = (envVar: string, fallback: string): string =>
  path.resolve(rootDir, process.env[envVar] ?? fallback);

export const config: Partial<WebdriverIO.Config> = {
  runner: 'local',

  specs: [path.resolve(rootDir, 'test/specs/**/*.spec.ts')],
  maxInstances: 1, // one device/simulator at a time

  logLevel: 'info',
  waitforTimeout: 15_000,
  connectionRetryTimeout: 180_000,
  connectionRetryCount: 2,

  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 180_000,
  },

  // WDIO starts and stops the Appium server for you (uses your global install)
  services: [['appium', { command: 'appium', args: { address: '127.0.0.1', port: 4723 } }]],

  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: 'allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],

  // Attach a screenshot to the Allure report when a test fails
  afterTest: async (_test, _context, { passed }) => {
    if (!passed) {
      await browser.takeScreenshot();
    }
  },
};