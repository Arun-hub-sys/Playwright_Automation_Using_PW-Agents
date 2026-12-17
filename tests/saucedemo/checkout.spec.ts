import { test, expect } from '@playwright/test';

test.describe('Core shopper operations', () => {
  test('Validate checkout information and place an order', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    const continueButton = page.locator('[data-test="continue"]');

    // 1. Start fresh signed-out with empty cart; sign in standard_user / secret_sauce, add Sauce Labs Backpack; verify cart contains one backpack.
    await page.goto('https://www.saucedemo.com/');
    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await loginButton.click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await cartLink.click();
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
    await expect(cartLink).toHaveAccessibleName('Cart, 1 items');

    // 2. Open cart and select Checkout; verify Checkout: Your Information and First Name, Last Name, Zip/Postal Code, Cancel, Continue controls.
    await page.locator('[data-test="checkout"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information');
    await expect(page.locator('[data-test="firstName"]')).toBeVisible();
    await expect(page.locator('[data-test="lastName"]')).toBeVisible();
    await expect(page.locator('[data-test="postalCode"]')).toBeVisible();
    await expect(page.locator('[data-test="cancel"]')).toBeVisible();
    await expect(continueButton).toBeVisible();

    // 3. Leave all fields blank and select Continue; verify checkout stays on step one and visible validation error identifies required missing information.
    await continueButton.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');

    // 4. Enter Taylor / Tester / 10001 and Continue; verify Checkout: Overview, backpack quantity 1, payment and shipping information; item total $29.99, tax $2.40, total $32.39.
    await page.locator('[data-test="firstName"]').fill('Taylor');
    await page.locator('[data-test="lastName"]').fill('Tester');
    await page.locator('[data-test="postalCode"]').fill('10001');
    await continueButton.click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');
    await expect(page.locator('[data-test="item-4-title-link"]')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('.cart_quantity')).toHaveText('1');
    await expect(page.locator('[data-test="payment-info-label"]')).toContainText('Payment Information:');
    await expect(page.locator('[data-test="shipping-info-label"]')).toContainText('Shipping Information:');
    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText('Item total: $29.99');
    await expect(page.locator('[data-test="tax-label"]')).toHaveText('Tax: $2.40');
    await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $32.39');

    // 5. Select Finish; verify Checkout: Complete! and Thank you for your order! confirmation, cart empty, Back Home control.
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Complete!');
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
    await expect(cartLink).toHaveAccessibleName('Cart, empty');
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();
  });
});
