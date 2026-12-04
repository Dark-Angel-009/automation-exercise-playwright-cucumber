/**
 * ProductsPage Page Object
 * Represents https://automationexercise.com/products
 * Handles product search, opening product details, and adding products to the cart.
 */

const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class ProductsPage extends BasePage {
  constructor(page) {
    super(page);

    // Page headings and search controls
    this.allProductsHeading = page.locator('h2.title:has-text("All Products")');
    this.searchedProductsHeading = page.locator('h2.title:has-text("Searched Products")');
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');

    // Product cards list
    this.productCards = page.locator('.features_items .product-image-wrapper');

    // "Added!" confirmation modal locators
    this.cartModal = page.locator('#cartModal');
    this.cartModalTitle = page.locator('#cartModal .modal-title');
    this.cartModalMessage = page.locator('#cartModal .modal-body p').first();
    this.viewCartModalLink = page.locator('#cartModal a[href="/view_cart"]');
    this.continueShoppingButton = page.locator('#cartModal button.close-modal');
  }

  async verifyAllProductsPageLoaded() {
    await expect(this.page).toHaveURL(/\/products/);
    await expect(this.allProductsHeading).toBeVisible();
  }

  async searchProduct(productName) {
    await this.fillInput(this.searchInput, productName);
    await this.clickElement(this.searchButton);
  }

  async verifySearchedProductsVisible(productName) {
    await expect(this.searchedProductsHeading).toBeVisible();
    const matchingCard = this.productCards.filter({ hasText: productName }).first();
    await expect(matchingCard).toBeVisible();
  }

  async openFirstProductDetails() {
    const firstViewProductLink = this.productCards
      .first()
      .locator('a[href^="/product_details/"]');
    await this.clickElement(firstViewProductLink);
  }

  /**
   * Clicks the static "Add to cart" button inside the product card (.productinfo)
   * rather than the animated hover overlay, keeping the click reliable.
   */
  async addProductToCart(productName) {
    const productCard = this.productCards.filter({ hasText: productName }).first();
    await expect(productCard).toBeVisible();

    const addToCartBtn = productCard.locator('.productinfo a.add-to-cart');
    await addToCartBtn.scrollIntoViewIfNeeded();
    await this.clickElement(addToCartBtn);
  }

  async verifyAddedToCartModal() {
    await expect(this.cartModal).toBeVisible();
    await expect(this.cartModalTitle).toHaveText('Added!');
    await expect(this.cartModalMessage).toHaveText('Your product has been added to cart.');
  }

  async clickViewCartInModal() {
    await this.clickElement(this.viewCartModalLink);
  }
}

module.exports = ProductsPage;
