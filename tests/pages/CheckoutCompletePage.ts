import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Page Object Model for the SauceDemo "Checkout: Complete!" Page.
 *
 * Represents the order confirmation page displayed after a successful checkout.
 */
export class CheckoutCompletePage {
  // --- Locators ---
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;
  readonly ponyExpressImage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeText = page.locator('[data-test="complete-text"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
    this.ponyExpressImage = page.locator('[data-test="pony-express"]');
  }

  // --- Actions ---

  /**
   * Navigate back to the Products page.
   */
  async goBackHome(): Promise<void> {
    await this.backHomeButton.click();
  }

  // --- Assertions ---

  /**
   * Assert that the checkout completion page is loaded.
   */
  async expectToBeVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Checkout: Complete!');
  }

  /**
   * Assert the "Thank you for your order!" confirmation header is displayed.
   */
  async expectOrderConfirmation(): Promise<void> {
    await expect(this.completeHeader).toBeVisible();
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }

  /**
   * Assert the dispatch confirmation text is displayed.
   */
  async expectDispatchText(): Promise<void> {
    await expect(this.completeText).toBeVisible();
    await expect(this.completeText).toContainText('Your order has been dispatched');
  }
}
