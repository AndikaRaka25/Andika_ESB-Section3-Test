import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Page Object Model for the SauceDemo "Checkout: Overview" Page.
 *
 * Provides methods to verify order summary, price calculations,
 * and complete the order.
 */
export class CheckoutOverviewPage {
  // --- Locators ---
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.cartItemNames = page.locator('[data-test="inventory-item-name"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
  }

  // --- Actions ---

  /**
   * Click the Finish button to complete the order.
   */
  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  // --- Data Extraction ---

  /**
   * Extract the subtotal (Item total) as a number.
   * Parses text like "Item total: $39.98" → 39.98
   */
  async getSubtotal(): Promise<number> {
    const text = (await this.subtotalLabel.textContent()) ?? '';
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  /**
   * Extract the tax amount as a number.
   * Parses text like "Tax: $3.20" → 3.20
   */
  async getTax(): Promise<number> {
    const text = (await this.taxLabel.textContent()) ?? '';
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  /**
   * Extract the displayed total as a number.
   * Parses text like "Total: $43.18" → 43.18
   */
  async getTotal(): Promise<number> {
    const text = (await this.totalLabel.textContent()) ?? '';
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  /**
   * Get all item names listed on the overview page.
   */
  async getItemNames(): Promise<string[]> {
    return await this.cartItemNames.allTextContents();
  }

  // --- Assertions ---

  /**
   * Assert that the Checkout Overview page is loaded.
   */
  async expectToBeVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Checkout: Overview');
  }

  /**
   * CRITICAL ASSERTION: Verify that Item Total + Tax = displayed Total.
   * Uses toBeCloseTo to handle floating-point precision issues.
   */
  async expectTotalCalculationCorrect(): Promise<void> {
    const subtotal = await this.getSubtotal();
    const tax = await this.getTax();
    const total = await this.getTotal();

    const calculatedTotal = subtotal + tax;

    // Use toBeCloseTo with 2 decimal places to handle floating-point arithmetic
    expect(calculatedTotal).toBeCloseTo(total, 2);
  }
}
