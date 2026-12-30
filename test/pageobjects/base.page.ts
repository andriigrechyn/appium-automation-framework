/**
 * Shared helpers. Anything that differs between iOS and Android
 * lives here so page objects and specs stay platform-agnostic.
 */
export default class BasePage {
  /** Accessibility ID: content-desc on Android, accessibilityIdentifier on iOS. */
  protected byId(id: string) {
    return $(`~${id}`);
  }

  /** Find an element containing the given visible text, on either platform. */
  protected byText(text: string) {
    return driver.isAndroid
      ? $$(`android=new UiSelector().textContains("${text}")`)[0]
      : $$(`-ios predicate string:label CONTAINS "${text}"`)[0];
  }

  protected async tap(element: ChainablePromiseElement) {
    await element.waitForDisplayed();
    await element.click();
  }

  protected async type(element: ChainablePromiseElement, value: string) {
    await element.waitForDisplayed();
    await element.setValue(value);
  }

  /** The Android keyboard often covers buttons; iOS generally doesn't need this. */
  protected async hideKeyboard() {
    if (!driver.isAndroid) return;
    try {
      await driver.hideKeyboard();
    } catch {
      // keyboard wasn't open
    }
  }

  /** Waits for a native alert/dialog and returns its title and message. */
  async waitForAlert(): Promise<{ title: string; message: string }> {
    if (driver.isIOS) {
      await driver.waitUntil(
        async () => {
          try {
            await driver.getAlertText();
            return true;
          } catch {
            return false;
          }
        },
        { timeout: 10_000, timeoutMsg: 'No alert appeared' },
      );
      // iOS returns "Title\nMessage"
      const [title, ...rest] = (await driver.getAlertText()).split('\n');
      return { title, message: rest.join('\n') };
    }

    const message = $('id=android:id/message');
    const title = $('id=com.wdiodemoapp:id/alert_title');

    await message.waitForDisplayed({ timeoutMsg: 'No alert appeared' });
    await title.waitForDisplayed({ timeoutMsg: 'Alert title was not found' });

    return {
      title: await title.getText(),
      message: await message.getText(),
    };
  }

  async acceptAlert() {
    if (driver.isIOS) {
      await driver.acceptAlert();
    } else {
      await this.tap($('id=android:id/button1'));
    }
  }
}