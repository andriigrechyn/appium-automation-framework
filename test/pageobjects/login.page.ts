import BasePage from './base.page.js';

/**
 * Login screen of the WebdriverIO Native Demo App.
 * The same accessibility IDs exist on iOS and Android.
 */
class LoginPage extends BasePage {
  get loginTab() {
    return driver.isIOS
      ? $('//XCUIElementTypeButton[@name="Login"]')
      : this.byId('Login');
  }
  get emailInput() {
    return this.byId('input-email');
  }
  get passwordInput() {
    return this.byId('input-password');
  }
  get loginButton() {
    return this.byId('button-LOGIN');
  }
  get invalidEmailError() {
    return this.byText('Please enter a valid email address');
  }
  get shortPasswordError() {
    return this.byText('Please enter at least 8 characters');
  }

  async open() {
    await this.tap(this.loginTab);
    await this.emailInput.waitForDisplayed();
  }

  async login(email: string, password: string) {
    await this.type(this.emailInput, email);
    await this.type(this.passwordInput, password);
    await this.hideKeyboard();
    await this.tap(this.loginButton);
  }

  async isTextDisplayed(text: string): Promise<boolean> {
    const element = this.byText(text);
    await element.waitForDisplayed({ timeout: 5_000 });
    return element.isDisplayed();
  }

}

export default new LoginPage();