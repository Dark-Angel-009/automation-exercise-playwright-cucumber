/**
 * Reusable Home & Navigation Step Definitions
 */

const { Given, When, Then } = require('@cucumber/cucumber');

Given('the user is on the Home page', async function () {
  await this.homePage.open();
});

Then('the Home page should load with all main elements visible', async function () {
  await this.homePage.verifyHomePageLoaded();
});

When('the user navigates to the Signup and Login page', async function () {
  await this.homePage.goToSignupLogin();
  await this.loginPage.verifyLoginPageLoaded();
});

When('the user navigates to the Products page', async function () {
  await this.homePage.goToProducts();
  await this.productsPage.verifyAllProductsPageLoaded();
});
