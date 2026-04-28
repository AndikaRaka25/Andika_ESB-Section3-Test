import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Page Object Model for the SauceDemo Cart Page.
 *
 * Provides methods to interact with cart items, verify contents,
 * and navigate to checkout.
 */
export class CartPage {
  // --- Locators ---
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly cartItemPrices: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.cartItemNames = page.locator('[data-test="inventory-item-name"]');
    this.cartItemPrices = page.locator('[data-test="inventory-item-price"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  // --- Actions ---

  /**
   * Click the Checkout button to proceed to the checkout flow.
   */
  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  /**
   * Remove an item from the cart by its product name.
   * @param productName - The exact product name to remove.
   */
  async removeItemByName(productName: string): Promise<void> {
    const itemContainer = this.cartItems.filter({
      has: this.page.locator('[data-test="inventory-item-name"]', { hasText: productName }),
    });
    await itemContainer.locator('button', { hasText: 'Remove' }).click();
  }

  /**
   * Get all item names currently in the cart.
   * @returns An array of item name strings.
   */
  async getCartItemNames(): Promise<string[]> {
    return await this.cartItemNames.allTextContents();
  }

  // --- Assertions ---

  /**
   * Assert that the Cart page is loaded.
   */
  async expectToBeVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Your Cart');
  }

  /**
   * Assert that specific items are present in the cart.
   * @param expectedNames - An array of product names expected in the cart.
   */
  async expectItemsInCart(expectedNames: string[]): Promise<void> {
    const actualNames = await this.getCartItemNames();
    for (const name of expectedNames) {
      expect(actualNames).toContain(name);
    }
  }

  /**
   * Assert the total number of items in the cart.
   * @param count - The expected number of cart items.
   */
  async expectCartItemCount(count: number): Promise<void> {
    await expect(this.cartItems).toHaveCount(count);
  }
}
