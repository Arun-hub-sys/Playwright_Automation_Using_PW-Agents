import { test, expect } from '@playwright/test';

test.describe('Core shopper operations', () => {
  test('Sign in with a valid demo account and reject invalid credentials', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');

    // 1. Start from a fresh signed-out session on https://www.saucedemo.com/; verify Username, Password, and Login controls are visible.
    await page.goto('https://www.saucedemo.com/');
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(loginButton).toBeVisible();

    // 2. Enter invalid username and password and select Login; verify remain on login page and visible authentication error; inventory not opened.
    await username.fill('invalid_user');
    await password.fill('wrong_password');
    await loginButton.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="error"]')).toBeVisible();

    // 3. Replace credentials with standard_user / secret_sauce, select Login; verify Products inventory page, product catalog and sorting control visible, cart empty.
    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginButton.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.locator('[data-test="title"]')).toBeVisible();
    await expect(page.locator('[data-test="product-sort-container"]')).toBeVisible();
    await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
  });
});
