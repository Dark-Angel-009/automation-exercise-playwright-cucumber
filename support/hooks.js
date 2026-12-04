/**
 * Cucumber Hooks (Before & After)
 * Similar to @Before and @After in JUnit/TestNG.
 * - Launches Playwright Chromium before each scenario
 * - Initializes Page Objects for the scenario
 * - Takes and attaches a screenshot whenever a scenario fails
 * - Closes the browser cleanly after each scenario
 */

const fs = require('fs');
const path = require('path');
const { Before, After, Status, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const config = require('../config/config');

// Import Page Object classes
const HomePage = require('../pages/HomePage');
const LoginPage = require('../pages/LoginPage');
const SignupPage = require('../pages/SignupPage');
const ProductsPage = require('../pages/ProductsPage');
const ProductDetailPage = require('../pages/ProductDetailPage');
const CartPage = require('../pages/CartPage');

// Increase Cucumber's default 5-second timeout for live website interactions
setDefaultTimeout(config.stepTimeout);

Before(async function () {
  // Read headless setting from cucumber.js worldParameters (true by default)
  const isHeadless = this.parameters.headless !== false;

  // Launch Chromium browser
  this.browser = await chromium.launch({
    headless: isHeadless,
    slowMo: isHeadless ? 0 : config.slowMo,
  });

  // Create an isolated browser context (fresh cookies/session per scenario)
  this.context = await this.browser.newContext({
    viewport: { width: 1280, height: 800 },
  });

  // Open a new browser tab
  this.page = await this.context.newPage();

  // Set Playwright's default timeouts for actions and navigations
  this.page.setDefaultTimeout(config.actionTimeout);
  this.page.setDefaultNavigationTimeout(config.navigationTimeout);

  // Block third-party ad networks so floating Google Ad banners/popups
  // do not cover buttons or hijack page navigation during tests
  await this.page.route(
    /googlesyndication\.com|doubleclick\.net|adservice\.google\.com/,
    (route) => route.abort()
  );

  // Initialize all Page Objects with the shared Playwright page
  this.homePage = new HomePage(this.page);
  this.loginPage = new LoginPage(this.page);
  this.signupPage = new SignupPage(this.page);
  this.productsPage = new ProductsPage(this.page);
  this.productDetailPage = new ProductDetailPage(this.page);
  this.cartPage = new CartPage(this.page);
});

After(async function (scenario) {
  try {
    // Capture screenshot only when the scenario fails
    if (scenario.result && scenario.result.status === Status.FAILED && this.page) {
      const screenshotsDir = path.join(process.cwd(), 'reports', 'screenshots');
      fs.mkdirSync(screenshotsDir, { recursive: true });

      // Build a safe filename from the scenario name and current timestamp
      const safeName = scenario.pickle.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const filePath = path.join(screenshotsDir, `${safeName}-${Date.now()}.png`);

      // Save screenshot to disk AND attach it inside the Cucumber HTML report
      const screenshotBuffer = await this.page.screenshot({
        path: filePath,
        fullPage: true,
      });
      await this.attach(screenshotBuffer, 'image/png');
    }
  } finally {
    // Always close context and browser even if taking a screenshot fails
    if (this.context) {
      await this.context.close();
    }
    if (this.browser) {
      await this.browser.close();
    }
  }
});
