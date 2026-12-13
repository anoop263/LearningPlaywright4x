import { test, expect, Locator } from '@playwright/test';
test('Automate Student Login', async ({ page }) => {

    page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter",
        {
            waitUntil: 'load',
            referer: "https://google.com"
        });
    let emailLocator: Locator = page.locator("#email");
    let passwordLocator: Locator = page.locator("#password");
    let loginButtonLocator: Locator = page.locator("button[data-testid='login-button']");

    await emailLocator.fill("anoop@gmail.com");
    await passwordLocator.fill("password123");
    await loginButtonLocator.click();

});
