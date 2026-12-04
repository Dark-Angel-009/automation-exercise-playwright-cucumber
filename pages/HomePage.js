/**
 * HomePage Page Object
 * Represents https://automationexercise.com/ and the shared top navigation bar.
 */

const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);

    // Header navigation locators
    this.logo = page.locator('img[alt="Website for automation practice"]');
    this.homeLink = page.locator('.navbar-nav a[href="/"]');
    this.productsLink = page.locator('.navbar-nav a[href="/products"]');
    this.cartLink = page.locator('.navbar-nav a[href="/view_cart"]');
    this.signupLoginLink = page.locator('.navbar-nav a[href="/login"]');
    this.logoutLink = page.locator('.navbar-nav a[href="/logout"]');
    this.deleteAccountLink = page.locator('.navbar-nav a[href="/delete_account"]');
    this.loggedInAsLink = page.locator('.navbar-nav li a:has-text("Logged in as")');

    // Home page main sections
    this.heroCarousel = page.locator('#slider-carousel');
    this.featuresItemsHeading = page.locator('h2.title:has-text("Features Items")');
  }

  async open() {
    await this.navigateTo('/');
  }

  async verifyHomePageLoaded() {
    await expect(this.page).toHaveTitle(/Automation Exercise/);
    await expect(this.logo).toBeVisible();
    await expect(this.heroCarousel).toBeVisible();
    await expect(this.featuresItemsHeading).toBeVisible();
    await expect(this.homeLink).toBeVisible();
    await expect(this.productsLink).toBeVisible();
    await expect(this.cartLink).toBeVisible();
    await expect(this.signupLoginLink).toBeVisible();
  }

  async goToSignupLogin() {
    await this.clickElement(this.signupLoginLink);
  }

  async goToProducts() {
    await this.clickElement(this.productsLink);
  }

  async goToCart() {
    await this.clickElement(this.cartLink);
  }

  async logout() {
    await this.clickElement(this.logoutLink);
  }

  async deleteAccount() {
    await this.clickElement(this.deleteAccountLink);
  }

  async verifyLoggedInAs(username) {
    await expect(this.loggedInAsLink).toBeVisible();
    await expect(this.loggedInAsLink).toContainText(`Logged in as ${username}`);
  }
}

module.exports = HomePage;
