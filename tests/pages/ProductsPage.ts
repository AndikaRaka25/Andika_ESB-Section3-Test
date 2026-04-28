import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Page Object Model for the SauceDemo Products (Inventory) Page.
 *
 * Provides methods to interact with products, sort them,
 * and navigate to the cart.
 */
export class ProductsPage {
  // --- Locators ---
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly inventoryItemNames: Locator;
  readonly inventoryItemPrices: Locator;
  readonly sortDropdown: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.inventoryItemNames = page.locator('[data-test="inventory-item-name"]');
    this.inventoryItemPrices = page.locator('[data-test="inventory-item-price"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  // --- Actions ---

  /**
   * Add a product to the cart by its exact display name.
   * Finds the inventory item container that contains the matching name,
   * then clicks its "Add to cart" button.
   * @param productName - The exact product name as displayed on the page.
   */
  async addToCartByName(productName: string): Promise<void> {
    const itemContainer = this.inventoryItems.filter({
      has: this.page.locator('[data-test="inventory-item-name"]', { hasText: productName }),
    });
    await itemContainer.locator('button', { hasText: 'Add to cart' }).click();
  }

  /**
   * Change the sort order using the dropdown.
   * @param option - The value attribute of the option to select.
   *                 Options: 'az' | 'za' | 'lohi' | 'hilo'
   */
  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  /**
   * Navigate to the Cart page by clicking the cart icon.
   */
  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  /**
   * Get all product names currently displayed on the page.
   * @returns An array of product name strings.
   */
  async getAllProductNames(): Promise<string[]> {
    return await this.inventoryItemNames.allTextContents();
  }

  /**
   * Get all product prices as numbers currently displayed on the page.
   * @returns An array of product prices as numbers.
   */
  async getAllProductPrices(): Promise<number[]> {
    const priceTexts = await this.inventoryItemPrices.allTextContents();
    return priceTexts.map((text) => parseFloat(text.replace('$', '')));
  }

  /**
   * Get the name of the first product displayed.
   * @returns The first product name string.
   */
  async getFirstProductName(): Promise<string> {
    return (await this.inventoryItemNames.first().textContent()) ?? '';
  }

  /**
   * Get the price of the first product displayed as a number.
   * @returns The first product price as a number.
   */
  async getFirstProductPrice(): Promise<number> {
    const text = (await this.inventoryItemPrices.first().textContent()) ?? '$0';
    return parseFloat(text.replace('$', ''));
  }

  // --- Assertions ---

  /**
   * Assert that the Products page is loaded by checking the title.
   */
  async expectToBeVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Products');
  }

  /**
   * Assert the cart badge shows the expected item count.
   * @param count - The expected number displayed on the cart badge.
   */
  async expectCartBadgeCount(count: number): Promise<void> {
    await expect(this.cartBadge).toHaveText(count.toString());
  }

  /**
   * Assert that products are sorted by price in descending order.
   */
  async expectProductsSortedByPriceDescending(): Promise<void> {
    const prices = await this.getAllProductPrices();
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
    }
  }
}
