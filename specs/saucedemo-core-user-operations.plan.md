# Sauce Demo Core User Operations Test Plan

## Application Overview

Functional test plan for the Sauce Demo (Swag Labs) e-commerce demo at https://www.saucedemo.com/. Exploration found a login form with published demo credentials, a six-item catalog with name/price sorting and product details, cart add/remove controls, required checkout information fields, a price-and-shipping overview, order completion confirmation, and a navigation menu with Logout. Each scenario is independent and begins from a fresh signed-out application state with an empty cart. Use standard_user / secret_sauce unless a scenario explicitly tests invalid login. Demo data only; no real payment or shipping is involved.

## Test Scenarios

### 1. Core shopper operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in with a valid demo account and reject invalid credentials

**File:** `tests/saucedemo/login.spec.ts`

**Steps:**
  1. Assumption: start from a fresh signed-out session on the Sauce Demo login page with no existing cart state.
    - expect: The login page is displayed with Username, Password, and Login controls.
  2. Enter an invalid username and password, then select Login.
    - expect: The user remains on the login page.
    - expect: A visible authentication error is shown; the inventory page is not opened.
  3. Replace the credentials with username standard_user and password secret_sauce, then select Login.
    - expect: The user is taken to the Products inventory page.
    - expect: The product catalog and sorting control are visible, and the cart is empty.

#### 1.2. Browse product details and sort the catalog

**File:** `tests/saucedemo/browse-products.spec.ts`

**Steps:**
  1. Assumption: start from a fresh signed-out session with an empty cart. Sign in using standard_user / secret_sauce.
    - expect: The Products page displays the catalog and a Sort products dropdown.
  2. Open the Sort products dropdown and select Price (low to high).
    - expect: Products are reordered from the least expensive to the most expensive.
    - expect: The selected sorting option is Price (low to high).
  3. Open the Sauce Labs Backpack product details.
    - expect: The product detail view shows the Sauce Labs Backpack name, description, price, and Add to cart control.
  4. Select Back to products.
    - expect: The Products catalog is displayed again with the default Name (A to Z) sort.

#### 1.3. Add a product to the cart and remove it

**File:** `tests/saucedemo/cart-management.spec.ts`

**Steps:**
  1. Assumption: start from a fresh signed-out session with an empty cart. Sign in using standard_user / secret_sauce.
    - expect: The Products page is displayed and the cart indicator shows no items.
  2. Select Add to cart for Sauce Labs Backpack.
    - expect: The cart indicator updates to 1 item.
    - expect: The product action changes to Remove.
  3. Open the shopping cart.
    - expect: Your Cart shows Sauce Labs Backpack with quantity 1.
    - expect: Continue Shopping and Checkout controls are available.
  4. Select Remove for the backpack.
    - expect: The backpack is removed from the cart and the cart indicator returns to empty/zero.
    - expect: No cart line item remains.
  5. Select Continue Shopping.
    - expect: The Products catalog is displayed.

#### 1.4. Validate checkout information and place an order

**File:** `tests/saucedemo/checkout.spec.ts`

**Steps:**
  1. Assumption: start from a fresh signed-out session with an empty cart. Sign in using standard_user / secret_sauce and add Sauce Labs Backpack to the cart.
    - expect: The cart contains one backpack.
  2. Open the cart and select Checkout.
    - expect: Checkout: Your Information is displayed with First Name, Last Name, Zip/Postal Code, Cancel, and Continue controls.
  3. Leave all customer-information fields blank and select Continue.
    - expect: Checkout does not proceed.
    - expect: A visible validation error identifies the missing required customer information.
  4. Enter Taylor as First Name, Tester as Last Name, and 10001 as Zip/Postal Code, then select Continue.
    - expect: Checkout: Overview is displayed with the backpack and quantity 1.
    - expect: Payment and shipping information are shown.
    - expect: For the backpack, item total is $29.99, tax is $2.40, and total is $32.39.
  5. Select Finish.
    - expect: Checkout: Complete! is displayed with the Thank you for your order! confirmation.
    - expect: The cart is empty and a Back Home control is available.

#### 1.5. Log out and verify the session ends

**File:** `tests/saucedemo/logout.spec.ts`

**Steps:**
  1. Assumption: start from a fresh signed-out session with an empty cart. Sign in using standard_user / secret_sauce.
    - expect: The Products inventory page is displayed.
  2. Open the navigation menu and select Logout.
    - expect: The browser returns to the Sauce Demo login page.
    - expect: Username and Password fields and the Login button are visible.
  3. Attempt to open the inventory page directly by navigating to https://www.saucedemo.com/inventory.html.
    - expect: The signed-out user cannot access the product inventory and is redirected to or remains at the login page.
