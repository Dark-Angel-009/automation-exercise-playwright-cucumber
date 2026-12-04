/**
 * Authentication Step Definitions (Registration, Login, Logout, Account Cleanup)
 */

const { Given, When, Then } = require('@cucumber/cucumber');
const config = require('../config/config');

/**
 * Shared helper that registers a fresh unique user via the UI
 * and saves the credentials in `world.testUser`.
 */
async function registerFreshUser(world) {
  world.testUser = config.createUniqueUser();
  await world.loginPage.startSignup(world.testUser.name, world.testUser.email);
  await world.signupPage.fillRegistrationForm(world.testUser);
  await world.signupPage.verifyAccountCreated();
  await world.signupPage.clickContinue();
}

When('the user registers a new unique user account', async function () {
  this.testUser = config.createUniqueUser();
  await this.loginPage.startSignup(this.testUser.name, this.testUser.email);
  await this.signupPage.fillRegistrationForm(this.testUser);
});

Then('the account should be created successfully', async function () {
  await this.signupPage.verifyAccountCreated();
  await this.signupPage.clickContinue();
});

Then('the user should be logged in with the registered name', async function () {
  await this.homePage.verifyLoggedInAs(this.testUser.name);
});

When('the user deletes the test account', async function () {
  await this.homePage.deleteAccount();
});

Then('the account should be deleted successfully', async function () {
  await this.signupPage.verifyAccountDeleted();
  await this.signupPage.clickContinue();
});

Given('a newly registered user is logged in', async function () {
  await this.homePage.open();
  await this.homePage.goToSignupLogin();
  await this.loginPage.verifyLoginPageLoaded();
  await registerFreshUser(this);
  await this.homePage.verifyLoggedInAs(this.testUser.name);
});

Given('a newly registered user is logged out', async function () {
  await this.homePage.open();
  await this.homePage.goToSignupLogin();
  await this.loginPage.verifyLoginPageLoaded();
  await registerFreshUser(this);
  await this.homePage.verifyLoggedInAs(this.testUser.name);
  await this.homePage.logout();
  await this.loginPage.verifyLoginPageLoaded();
});

When('the user logs in with the registered user credentials', async function () {
  await this.loginPage.login(this.testUser.email, this.testUser.password);
});

When(
  'the user attempts to login with email {string} and password {string}',
  async function (email, password) {
    await this.loginPage.login(email, password);
  }
);

Then('an invalid login error message should be displayed', async function () {
  await this.loginPage.verifyInvalidLoginError();
});

When('the user clicks the Logout link', async function () {
  await this.homePage.logout();
});

Then('the user should be redirected to the Login page', async function () {
  await this.loginPage.verifyLoginPageLoaded();
});
