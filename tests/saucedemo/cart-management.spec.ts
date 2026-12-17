import { test, expect } from '@playwright/test';

test.describe('Core shopper operations', () => {
  test('Add a product to the cart and remove it', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    const backpackTitle = page.locator('[data-test="item-4-title-link"]');

    // 1. Start from fresh signed-out session with empty cart; sign in standard_user / secret_sauce; verify Products page and empty cart.
    await page.goto('https://www.saucedemo.com/');
    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginButton.click();
    await expect(page.locator('[data-test="title"]')).toBeVisible();
    await expect(cartLink).toHaveAccessibleName('Cart, empty');

    // 2. Select Add to cart for Sauce Labs Backpack; verify cart indicator updates to 1 item and product action changes to Remove.
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(cartLink).toHaveAccessibleName('Cart, 1 items');
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();

    // 3. Open shopping cart; verify Your Cart shows backpack quantity 1 and Continue Shopping / Checkout controls.
    await cartLink.click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
    await expect(backpackTitle).toBeVisible();
    await expect(page.locator('.cart_quantity')).toHaveText('1');
    await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();

    // 4. Select Remove for backpack; verify cart indicator empty/zero and no cart line item remains.
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await expect(cartLink).toHaveAccessibleName('Cart, empty');
    await expect(backpackTitle).toHaveCount(0);

    // 5. Select Continue Shopping; verify Products catalog displayed.
    await page.locator('[data-test="continue-shopping"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });
});
