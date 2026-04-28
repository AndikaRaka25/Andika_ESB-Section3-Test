/**
 * Test Data Configuration for SauceDemo E2E Tests.
 *
 * Centralizes all test data (credentials, product names, customer info)
 * to keep test files clean and make data changes easy.
 */
export const TestData = {
  /** Valid user credentials */
  validUser: {
    username: process.env.STANDARD_USER || 'standard_user',
    password: process.env.STANDARD_PASSWORD || 'secret_sauce',
  },

  /** Invalid credentials for negative login tests */
  invalidUser: {
    username: process.env.INVALID_USER || 'invalid_user',
    password: process.env.INVALID_PASSWORD || 'wrong_password',
  },

  /** Locked-out user credentials */
  lockedOutUser: {
    username: process.env.LOCKED_OUT_USER || 'locked_out_user',
    password: process.env.STANDARD_PASSWORD || 'secret_sauce',
  },

  /** Expected error messages */
  errorMessages: {
    invalidCredentials:
      'Epic sadface: Username and password do not match any user in this service',
    lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
    usernameRequired: 'Epic sadface: Username is required',
    passwordRequired: 'Epic sadface: Password is required',
  },

  /** Products to use in checkout flow tests */
  checkoutProducts: {
    item1: 'Sauce Labs Backpack',
    item2: 'Sauce Labs Bike Light',
  },

  /** Customer information for the checkout form */
  customerInfo: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '10001',
  },

  /** Order confirmation messages */
  orderConfirmation: {
    thankYouHeader: 'Thank you for your order!',
    dispatchText: 'Your order has been dispatched',
  },
} as const;
