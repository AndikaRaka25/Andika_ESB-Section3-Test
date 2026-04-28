import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Page Object Model for the SauceDemo "Checkout: Your Information" Page.
 *
 * Handles the customer information form during checkout.
 */
export class CheckoutInfoPage {
  // --- Locators ---
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  // --- Actions ---

  /**
   * Fill the checkout customer information form.
   * @param firstName - Customer first name.
   * @param lastName - Customer last name.
   * @param postalCode - Customer zip/postal code.
   */
  async fillForm(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  /**
   * Click the Continue button to proceed to the Checkout Overview page.
   */
  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  /**
   * Fill the form and continue in a single step.
   * @param firstName - Customer first name.
   * @param lastName - Customer last name.
   * @param postalCode - Customer zip/postal code.
   */
  async fillAndContinue(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fillForm(firstName, lastName, postalCode);
    await this.continue();
  }

  // --- Assertions ---

  /**
   * Assert that the Checkout Information page is loaded.
   */
  async expectToBeVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Checkout: Your Information');
  }
}
