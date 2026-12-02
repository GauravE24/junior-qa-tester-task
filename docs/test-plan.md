# Test Plan — Sauce Demo (Swag Labs)

## 1. Objective
Verify core e-commerce workflows, UI behavior, error handling, and user-role differences on **Sauce Demo** (`https://www.saucedemo.com`) across standard and edge-case user accounts before sign-off.

## 2. Target Application & Test Accounts
- **Application Under Test:** Sauce Demo (`https://www.saucedemo.com`)
- **Password (all accounts):** `secret_sauce`
- **Accounts in Scope:**
  - `standard_user`: Normal baseline behavior across login, inventory, cart, and checkout.
  - `locked_out_user`: Access blocked with an appropriate lock-out error message.
  - `problem_user`: Known UI/functional anomalies (e.g., mismatched images, sorting/form quirks) used for defect discovery.
  - `performance_glitch_user`: Intentionally delayed responses used to verify loading stability and timeouts.

## 3. Scope

### In Scope
- **Authentication:** Valid login, invalid/blank credentials, locked-out account handling, logout via side menu, and unauthenticated direct URL access protection.
- **Product Listing & Sorting:** Product catalog display (names, descriptions, prices, images, add/remove buttons) and sorting by Name (`A to Z`, `Z to A`) and Price (`low to high`, `high to low`).
- **Shopping Cart:** Adding/removing single and multiple items from inventory and cart views, cart badge counter accuracy, and item persistence across navigation.
- **Checkout Flow:** Navigating from cart to checkout, Step One form validation (First Name, Last Name, Postal Code), Step Two item/price/tax/total summary, order completion screen, and cancel/back navigation.

### Out of Scope
- Real payment gateway processing or live order fulfillment emails.
- Backend database or server infrastructure load/stress testing beyond UI behavior on `performance_glitch_user`.
- Third-party social links in the footer beyond basic link presence/target check.

## 4. Test Strategy & Types
- **Functional & UI Testing:** Verify workflows, navigation, button states, cart badge counts, and layout alignment.
- **Negative & Boundary Testing:** Test empty fields, wrong credentials, locked accounts, and missing checkout inputs.
- **Exploratory & Defect Testing:** Focus on `problem_user` and `performance_glitch_user` to uncover real bugs and log separate GitHub Issues.
- **Automated Regression Testing:** Automate key end-to-end journeys in Playwright (`e2e-tests/`) and run them via `npm test` and GitHub Actions CI.

## 5. Environment & Tools
- **Browser:** Desktop Chrome / Chromium (plus responsive/mobile viewport checks where helpful).
- **Automation & CI:** Playwright Test runner, Node.js, Git, GitHub Issues, GitHub Projects (Kanban), and GitHub Actions.

## 6. Entry & Exit Criteria
- **Entry Criteria:** Sauce Demo is reachable (`https://www.saucedemo.com`), test credentials are confirmed, and test case suite is documented.
- **Exit Criteria:** All planned test cases are executed, critical/blocking flows for `standard_user` pass, and discovered bugs are logged as individual GitHub Issues with screenshots and tracked on the GitHub Project board.

## 7. Risks & Mitigation
- **Third-Party Demo Site Availability:** Sauce Demo is an external public demo app; if temporarily slow or down, re-run and note timestamps/screenshots in bug reports.
- **Artificially Slow Account (`performance_glitch_user`):** Configure reasonable wait timeouts in automated tests and avoid flaky hard-coded sleeps where assertions can wait cleanly.
