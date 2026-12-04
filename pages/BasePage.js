/**
 * BasePage Class
 * Parent class for all Page Objects (follows Page Object Model).
 * Holds common browser helper methods so we don't repeat code across pages.
 */

const config = require('../config/config');

class BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Playwright Page instance
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Opens a path relative to the baseUrl (e.g., '/' or '/products').
   * Uses 'domcontentloaded' so slow external scripts don't delay tests.
   */
  async navigateTo(path = '/') {
    await this.page.goto(`${config.baseUrl}${path}`, {
      waitUntil: 'domcontentloaded',
    });
  }

  /**
   * Clicks an element after Playwright confirms it is visible and ready.
   */
  async clickElement(locator) {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  /**
   * Clears and types text into an input field.
   */
  async fillInput(locator, text) {
    await locator.waitFor({ state: 'visible' });
    await locator.fill(text);
  }
}

module.exports = BasePage;
