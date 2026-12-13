import { test, expect, Locator } from '@playwright/test';
test("Verify error message in wingify Free Trial", async ({ page }) => {
    await page.goto("https://wingify.com/free-trial/");

    let businessEmail: Locator = page.locator("#free-trial-step1-email");
    await businessEmail.fill("anoop");

    let agreeCommunicationCheckbox: Locator = page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox");
    await agreeCommunicationCheckbox.click();

    let agreePrivacyPolicyCheckbox: Locator = page.locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox");
    await agreePrivacyPolicyCheckbox.click();

    let createAccount: Locator = page.locator("//span[contains (text(), 'Create a Free Trial Account')]");
    await createAccount.click();
    await page.waitForTimeout(2000);

    let emailErrorMessage: Locator = page.locator("//div[contains (text(), 'The email address you entered is incorrect.')]");
    expect(emailErrorMessage).toContainText("The email address you entered is incorrect.");
    console.log(await emailErrorMessage.innerText());
});
