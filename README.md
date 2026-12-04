# Automation Exercise - Playwright + Cucumber.js (BDD)

A beginner-friendly End-to-End (E2E) test automation framework built with **JavaScript**, **Playwright**, and **Cucumber.js** following the **Page Object Model (POM)** pattern for [Automation Exercise](https://automationexercise.com/).

## Tech Stack
- **Language:** JavaScript (Node.js)
- **Browser Automation & Assertions:** Playwright (`@playwright/test`)
- **BDD Framework:** Cucumber.js (`@cucumber/cucumber`)
- **Design Pattern:** Page Object Model (POM)
- **Reporting:** Cucumber Built-in HTML Report + Automatic Failure Screenshots

## Project Structure
```text
├── config/            # Base URL, timeouts, and unique test user generator
├── features/          # Gherkin BDD feature files
├── pages/             # Page Object classes (POM)
├── step-definitions/  # Reusable Cucumber step definitions
├── support/           # Custom World & Before/After browser hooks
├── reports/           # Generated HTML report & failure screenshots
├── cucumber.js        # Cucumber runner configuration
└── package.json       # Project dependencies and npm test scripts
```

## Automated Scenarios
1. Home page verification
2. User registration (with dynamic unique email + cleanup)
3. Valid login
4. Invalid login error validation
5. Logout
6. Product search
7. View product details
8. Add product to cart
9. Verify cart details (name, price, quantity, total)
10. Remove product from cart

## Setup & Execution
```bash
# Install dependencies
npm install

# Install Playwright Chromium browser
npx playwright install chromium

# Run all tests (headless)
npm test

# Run all tests with visible browser (headed)
npm run test:headed

# Run smoke tests only
npm run test:smoke
```

After execution, open `reports/cucumber-report.html` in any browser to view the test report.
