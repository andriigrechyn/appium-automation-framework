import LoginPage from '../pageobjects/login.page.js';

describe('Login', () => {
  before(async () => {
    await LoginPage.open();
  });

  it('logs in with valid credentials', async () => {
    await LoginPage.login('test@example.com', 'Password123!');

    const alert = await LoginPage.waitForAlert();
    expect(alert.title).toBe('Success');
    expect(alert.message).toContain('You are logged in');

    await LoginPage.acceptAlert();
  });

  it('shows a validation error for an invalid email', async () => {
    await LoginPage.login('not-an-email', 'Password123!');

    await LoginPage.invalidEmailError.waitForDisplayed();
    expect(await LoginPage.invalidEmailError.isDisplayed()).toBe(true);
  });

  it('shows a validation error for a short password', async () => {
    await LoginPage.login('test@example.com', '123');

    await LoginPage.shortPasswordError.waitForDisplayed();
    expect(await LoginPage.shortPasswordError.isDisplayed()).toBe(true);
  });
});