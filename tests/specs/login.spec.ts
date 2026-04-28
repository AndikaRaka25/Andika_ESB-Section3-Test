import { test, expect } from '../fixtures';
import { TestData } from '../data/test-data';

/**
 * Test Suite: Customer Login & Validation
 *
 * Covers:
 * - Successful login with valid credentials → redirect to Products page
 * - Negative case: error message for wrong credentials
 * - Negative case: error message for locked-out user
 * - Edge case: empty username/password
 */
test.describe('Customer Login & Validation', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should login successfully with valid credentials and redirect to Products page', async ({
    loginPage,
    productsPage,
    page,
  }) => {
    // Act: Login with valid credentials
    await loginPage.login(TestData.validUser.username, TestData.validUser.password);

    // Assert: Redirected to the Products page
    await productsPage.expectToBeVisible();
    await expect(page).toHaveURL(/inventory/);
  });

  test('should display error message for invalid credentials', async ({ loginPage, page }) => {
    // Act: Login with invalid credentials
    await loginPage.login(TestData.invalidUser.username, TestData.invalidUser.password);

    // Assert: Error message is displayed with correct text
    await loginPage.expectErrorMessage(TestData.errorMessages.invalidCredentials);

    // Assert: User remains on the login page
    await expect(page).toHaveURL(/.*saucedemo\.com\/?$/);
  });

  test('should display error message for locked-out user', async ({ loginPage }) => {
    // Act: Login with locked-out user credentials
    await loginPage.login(TestData.lockedOutUser.username, TestData.lockedOutUser.password);

    // Assert: Locked-out error message is displayed
    await loginPage.expectErrorMessage(TestData.errorMessages.lockedOut);
  });

  test('should display error message when username is empty', async ({ loginPage }) => {
    // Act: Attempt login with empty username
    await loginPage.login('', TestData.validUser.password);

    // Assert: Username required error is displayed
    await loginPage.expectErrorMessage(TestData.errorMessages.usernameRequired);
  });

  test('should display error message when password is empty', async ({ loginPage }) => {
    // Act: Attempt login with empty password
    await loginPage.login(TestData.validUser.username, '');

    // Assert: Password required error is displayed
    await loginPage.expectErrorMessage(TestData.errorMessages.passwordRequired);
  });
});
