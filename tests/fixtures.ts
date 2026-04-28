import { test as base } from '@playwright/test';
import {
  LoginPage,
  ProductsPage,
  CartPage,
  CheckoutInfoPage,
  CheckoutOverviewPage,
  CheckoutCompletePage,
} from './pages';

/**
 * Custom fixture type definition for all Page Objects.
 * Extends the base Playwright test with pre-instantiated page objects.
 */
type PageFixtures = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
};

/**
 * Extended test object with custom fixtures.
 *
 * Each test automatically receives pre-instantiated page objects,
 * eliminating boilerplate `new PageObject(page)` calls in every test.
 *
 * Usage:
 *   import { test, expect } from '../fixtures';
 *   test('my test', async ({ loginPage, productsPage }) => { ... });
 */
export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutInfoPage: async ({ page }, use) => {
    await use(new CheckoutInfoPage(page));
  },
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },
});

export { expect } from '@playwright/test';
