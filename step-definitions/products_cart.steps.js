/**
 * Products & Shopping Cart Step Definitions
 */

const { Given, When, Then } = require('@cucumber/cucumber');

When('the user searches for product {string}', async function (productName) {
  await this.productsPage.searchProduct(productName);
});

Then('the Searched Products heading should be visible', async function () {
  // Visibility is verified together with the matching product card in the next step,
  // or directly via the heading locator here for reusability.
  await this.productsPage.searchedProductsHeading.waitFor({ state: 'visible' });
});

Then('the search results should contain {string}', async function (productName) {
  await this.productsPage.verifySearchedProductsVisible(productName);
});

When('the user opens the details page for the first product', async function () {
  await this.productsPage.openFirstProductDetails();
});

Then(
  'the product details page should display name, category, price, availability, condition, and brand',
  async function () {
    await this.productDetailPage.verifyProductDetailsVisible();
  }
);

When('the user adds product {string} to the cart', async function (productName) {
  await this.productsPage.addProductToCart(productName);
});

Then('the product added confirmation modal should appear', async function () {
  await this.productsPage.verifyAddedToCartModal();
});

Given('the user has added product {string} to the cart', async function (productName) {
  await this.homePage.open();
  await this.homePage.goToProducts();
  await this.productsPage.verifyAllProductsPageLoaded();
  await this.productsPage.addProductToCart(productName);
  await this.productsPage.verifyAddedToCartModal();
});

When('the user opens the Cart page from the confirmation modal', async function () {
  await this.productsPage.clickViewCartInModal();
  await this.cartPage.verifyCartPageLoaded();
});

Then(
  'the cart should display product {string} with price {string}, quantity {string}, and total {string}',
  async function (productName, price, quantity, total) {
    await this.cartPage.verifyProductInCart(productName, price, quantity, total);
  }
);

When('the user removes product {string} from the cart', async function (productName) {
  await this.cartPage.removeProductFromCart(productName);
});

Then('the cart should be empty', async function () {
  await this.cartPage.verifyCartIsEmpty();
});
