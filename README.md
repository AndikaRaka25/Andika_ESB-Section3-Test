# SauceDemo E2E Test Suite

Automated end-to-end test suite for the [SauceDemo](https://www.saucedemo.com/) sample e-commerce application, built with **Playwright** and **TypeScript**.

## 🏗️ Architecture

This project follows the **Page Object Model (POM)** design pattern with custom Playwright fixtures for clean, maintainable test code.

```
tests/
├── data/
│   └── test-data.ts          # Centralized test data & credentials
├── pages/
│   ├── index.ts              # Barrel export for all page objects
│   ├── LoginPage.ts          # Login page interactions & assertions
│   ├── ProductsPage.ts       # Product listing, sorting, cart actions
│   ├── CartPage.ts           # Cart verification & checkout navigation
│   ├── CheckoutInfoPage.ts   # Checkout customer information form
│   ├── CheckoutOverviewPage.ts  # Order overview & price calculation
│   └── CheckoutCompletePage.ts  # Order confirmation assertions
├── specs/
│   ├── login.spec.ts         # Login & validation test cases
│   ├── checkout.spec.ts      # End-to-end checkout flow
│   └── sorting.spec.ts       # Product sorting functionality
└── fixtures.ts               # Custom Playwright fixtures (DI for POMs)
```

## 🚀 Setup & Installation

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x

### Steps

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Install Playwright browsers:**

   ```bash
   npx playwright install
   ```

4. **Configure environment (optional):**

   The `.env` file is pre-configured with default credentials. You can modify it if needed:

   ```env
   BASE_URL=https://www.saucedemo.com
   STANDARD_USER=standard_user
   STANDARD_PASSWORD=secret_sauce
   ```

## ▶️ Running Tests

### Run all tests (headless)

```bash
npm test
```

### Run tests in headed mode (visible browser)

```bash
npm run test:headed
```

### Run tests with Playwright UI mode

```bash
npm run test:ui
```

### Run individual test suites

```bash
npm run test:login       # Login & Validation tests
npm run test:checkout    # End-to-End Checkout Flow
npm run test:sorting     # Sorting Functionality tests
```

### View HTML report

```bash
npm run report
```

## 🧪 Test Coverage

### 1. Customer Login & Validation (`login.spec.ts`)

| Test Case                                 | Type     |
| ----------------------------------------- | -------- |
| Login with valid credentials → Products   | Positive |
| Error message for invalid credentials     | Negative |
| Error message for locked-out user         | Negative |
| Error message when username is empty      | Edge     |
| Error message when password is empty      | Edge     |

### 2. End-to-End Checkout Flow (`checkout.spec.ts`)

| Step                                         | Assertion                                     |
| -------------------------------------------- | --------------------------------------------- |
| Add two distinct items to cart               | Cart badge shows count of 2                   |
| Navigate to Cart page                        | Correct items listed, item count verified      |
| Fill checkout information form               | Form submitted successfully                   |
| **Checkout Overview - Price Calculation**    | **Item Total + Tax = Total (±0.01)**          |
| Complete order                               | "Thank you for your order!" confirmation shown |

### 3. Sorting Functionality (`sorting.spec.ts`)

| Test Case                             | Assertion                                    |
| ------------------------------------- | -------------------------------------------- |
| Sort by "Price (high to low)"         | First item is the most expensive             |
| Descending order verification         | All prices are in non-increasing order       |

## 🔧 Technical Details

- **Framework:** Playwright v1.59+
- **Language:** TypeScript
- **Design Pattern:** Page Object Model (POM)
- **Fixtures:** Custom Playwright fixtures for dependency injection
- **Test Data:** Externalized via `test-data.ts` + `.env` override
- **Selectors:** `data-test` attributes for stability
- **Price Assertion:** Uses `toBeCloseTo(value, 2)` for floating-point safety
- **Reporting:** HTML report + list reporter for console output

## 📝 Key Design Decisions

1. **`data-test` Selectors:** All page objects use `data-test` attribute selectors provided by SauceDemo, making tests resilient to CSS/layout changes.

2. **Custom Fixtures:** Page objects are injected via Playwright's fixture system, removing boilerplate `new Page()` calls and ensuring each test gets a fresh instance.

3. **Centralized Test Data:** Credentials and product data are in `test-data.ts` with `.env` overrides, making it easy to switch environments without code changes.

4. **toBeCloseTo for Prices:** The critical price assertion uses `toBeCloseTo(total, 2)` to handle floating-point arithmetic edge cases (e.g., `$29.99 + $9.99 = $39.98`).
