import { test, expect } from '@playwright/test';

test.describe('Core shopper operations', () => {
  test('Browse product details and sort the catalog', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');
    const productSort = page.locator('[data-test="product-sort-container"]');

    // 1. Start from a fresh signed-out session with an empty cart. Sign in using standard_user / secret_sauce; verify Products page displays catalog and Sort products dropdown.
    await page.goto('https://www.saucedemo.com/');
    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginButton.click();
    await expect(page.locator('[data-test="title"]')).toBeVisible();
    await expect(productSort).toBeVisible();

    // 2. Select Price (low to high); verify products are reordered least to most expensive and selected option is Price (low to high).
    await productSort.selectOption('lohi');
    await expect(productSort).toHaveValue('lohi');
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText([
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]);

    // 3. Open Sauce Labs Backpack details; verify name, description, price, and Add to cart control.
    await page.locator('[data-test="item-4-img-link"]').click();
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('[data-test="inventory-item-desc"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
    await expect(page.locator('[data-test="add-to-cart"]')).toBeVisible();

    // 4. Select Back to products; verify the catalog returns with its default name sort.
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page.locator('[data-test="title"]')).toBeVisible();
    await expect(productSort).toHaveValue('az');
  });
});
