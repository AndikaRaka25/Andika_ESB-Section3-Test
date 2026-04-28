import { test, expect } from '../fixtures';
import { TestData } from '../data/test-data';

/**
 * Test Suite: Product Sorting Functionality
 *
 * Covers:
 * - Sorting by "Price (high to low)" and verifying the first item
 *   is the most expensive product in the list.
 */
test.describe('Product Sorting Functionality', () => {
  test.beforeEach(async ({ loginPage }) => {
    // Pre-condition: Login and land on the Products page
    await loginPage.goto();
    await loginPage.login(TestData.validUser.username, TestData.validUser.password);
  });

  test('should sort products by price high to low and display the most expensive item first', async ({
    productsPage,
  }) => {
    // Verify we are on the Products page
    await productsPage.expectToBeVisible();

    // Act: Sort by price high to low
    await productsPage.sortBy('hilo');

    // Collect all prices after sorting
    const prices = await productsPage.getAllProductPrices();

    // Assert: The first item's price is the maximum price in the list
    const maxPrice = Math.max(...prices);
    const firstPrice = await productsPage.getFirstProductPrice();
    expect(firstPrice).toBe(maxPrice);

    // Assert: The entire list is sorted in descending order
    await productsPage.expectProductsSortedByPriceDescending();
  });
});
