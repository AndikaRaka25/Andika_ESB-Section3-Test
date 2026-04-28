import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Page Object Model for the SauceDemo Login Page.
 *
 * Encapsulates all selectors and actions related to the login page,
 * promoting reusability and maintainability across tests.
 */
export class LoginPage {
  // --- Locators ---
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.errorButton = page.locator('.error-button');
  }

  // --- Actions ---

  /**
   * Navigate to the login page.
   */
  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  /**
   * Perform login with the given credentials.
   * @param username - The username to enter.
   * @param password - The password to enter.
   */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // --- Assertions ---

  /**
   * Assert that the error message container is visible and contains the expected text.
   * @param expectedMessage - The expected error message text.
   */
  async expectErrorMessage(expectedMessage: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedMessage);
  }

  /**
   * Assert that the login page is fully loaded and visible.
   */
  async expectToBeVisible(): Promise<void> {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }
}
