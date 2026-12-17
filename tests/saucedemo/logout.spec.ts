import { test, expect } from '@playwright/test';

test.describe('Core shopper operations', () => {
  test('Log out and verify the session ends', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');

    // 1. Start fresh signed-out with empty cart; sign in using standard_user / secret_sauce; verify Products inventory.
    await page.goto('https://www.saucedemo.com/');
    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginButton.click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    // 2. Open navigation menu and select Logout; verify browser returns to login page and Username, Password, Login controls visible.
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.locator('[data-test="logout-sidebar-link"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(loginButton).toBeVisible();

    // 3. Navigate directly to https://www.saucedemo.com/inventory.html; verify signed-out user cannot access inventory and is redirected to or remains at login page.
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginButton).toBeVisible();
  });
});
