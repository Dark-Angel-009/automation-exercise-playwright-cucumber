/**
 * Cucumber Custom World
 * Think of World as a shared "context" object created fresh for each scenario.
 * It stores the Playwright browser, context, page, and Page Objects so every
 * step definition in the same scenario shares the same browser tab and test data.
 */

const { setWorldConstructor, World } = require('@cucumber/cucumber');

class CustomWorld extends World {
  constructor(options) {
    super(options);

    // Playwright objects initialized in support/hooks.js
    this.browser = null;
    this.context = null;
    this.page = null;

    // Shared scenario state (for example, credentials created during registration)
    this.testUser = null;

    // Page Object instances (initialized once page is created)
    this.homePage = null;
    this.loginPage = null;
    this.signupPage = null;
    this.productsPage = null;
    this.productDetailPage = null;
    this.cartPage = null;
  }
}

// Register our CustomWorld class with Cucumber
setWorldConstructor(CustomWorld);
