import { test, expect } from '../fixtures';
import { TestData } from '../data/test-data';

/**
 * Test Suite: End-to-End Checkout Flow
 *
 * Covers the complete purchase journey:
 * 1. Login → Products page
 * 2. Add two distinct items to cart
 * 3. Verify correct items in Cart
 * 4. Fill checkout information
 * 5. Verify price calculation (Item Total + Tax = Total)
 * 6. Complete order and verify confirmation message
 */
test.describe('End-to-End Checkout Flow', () => {
  test.beforeEach(async ({ loginPage }) => {
    // Pre-condition: Login with valid credentials before each test
    await loginPage.goto();
    await loginPage.login(TestData.validUser.username, TestData.validUser.password);
  });

  test('should complete full checkout flow with price verification', async ({
    productsPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    const { item1, item2 } = TestData.checkoutProducts;

    // ---------------------------------------------------------------
    // STEP 1: Add two distinct items to the cart
    // ---------------------------------------------------------------
    await productsPage.addToCartByName(item1);
    await productsPage.addToCartByName(item2);

    // Verify the cart badge shows 2 items
    await productsPage.expectCartBadgeCount(2);

    // ---------------------------------------------------------------
    // STEP 2: Navigate to Cart and verify the correct items are listed
    // ---------------------------------------------------------------
    await productsPage.goToCart();
    await cartPage.expectToBeVisible();
    await cartPage.expectCartItemCount(2);
    await cartPage.expectItemsInCart([item1, item2]);

    // ---------------------------------------------------------------
    // STEP 3: Proceed to Checkout and fill the information form
    // ---------------------------------------------------------------
    await cartPage.proceedToCheckout();
    await checkoutInfoPage.expectToBeVisible();
    await checkoutInfoPage.fillAndContinue(
      TestData.customerInfo.firstName,
      TestData.customerInfo.lastName,
      TestData.customerInfo.postalCode,
    );

    // ---------------------------------------------------------------
    // STEP 4: Verify Checkout Overview - CRITICAL PRICE ASSERTION
    // ---------------------------------------------------------------
    await checkoutOverviewPage.expectToBeVisible();

    // Verify the correct items are displayed in the overview
    const overviewItems = await checkoutOverviewPage.getItemNames();
    expect(overviewItems).toContain(item1);
    expect(overviewItems).toContain(item2);

    // CRITICAL ASSERTION: Item Total + Tax = Total
    await checkoutOverviewPage.expectTotalCalculationCorrect();

    // ---------------------------------------------------------------
    // STEP 5: Complete the order and verify confirmation
    // ---------------------------------------------------------------
    await checkoutOverviewPage.finishOrder();
    await checkoutCompletePage.expectToBeVisible();
    await checkoutCompletePage.expectOrderConfirmation();
    await checkoutCompletePage.expectDispatchText();
  });
});
