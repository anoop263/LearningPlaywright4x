import { test, expect } from '@playwright/test';


test('test', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('anoop');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('password');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
});



//failed test case => contain test case added extra c in Epic
// test('test', async ({ page }) => {
//   await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
//   await page.locator('[data-test="username"]').click();
//   await page.locator('[data-test="username"]').fill('anoop');
//   await page.locator('[data-test="password"]').click();
//   await page.locator('[data-test="password"]').fill('password');
//   await page.locator('[data-test="login-button"]').click();
//   await expect(page.locator('[data-test="error"]')).toContainText('Epicc sadface: Username and password do not match any user in this service');
// });