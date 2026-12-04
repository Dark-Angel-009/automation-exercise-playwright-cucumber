/**
 * LoginPage Page Object
 * Represents https://automationexercise.com/login
 * Contains both the "Login to your account" and "New User Signup!" forms.
 */

const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    // Login form locators
    this.loginHeading = page.locator('h2:has-text("Login to your account")');
    this.loginEmailInput = page.locator('[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.loginErrorMessage = page.locator('form[action="/login"] p');

    // New User Signup form locators
    this.signupHeading = page.locator('h2:has-text("New User Signup!")');
    this.signupNameInput = page.locator('[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
  }

  async verifyLoginPageLoaded() {
    await expect(this.page).toHaveURL(/\/login/);
    await expect(this.loginHeading).toBeVisible();
    await expect(this.signupHeading).toBeVisible();
  }

  async login(email, password) {
    await this.fillInput(this.loginEmailInput, email);
    await this.fillInput(this.loginPasswordInput, password);
    await this.clickElement(this.loginButton);
  }

  async startSignup(name, email) {
    await this.fillInput(this.signupNameInput, name);
    await this.fillInput(this.signupEmailInput, email);
    await this.clickElement(this.signupButton);
  }

  async verifyInvalidLoginError() {
    await expect(this.loginErrorMessage).toBeVisible();
    await expect(this.loginErrorMessage).toHaveText('Your email or password is incorrect!');
  }
}

module.exports = LoginPage;
