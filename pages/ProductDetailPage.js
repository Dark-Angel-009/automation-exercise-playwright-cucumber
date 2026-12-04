/**
 * ProductDetailPage Page Object
 * Represents https://automationexercise.com/product_details/<id>
 */

const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class ProductDetailPage extends BasePage {
  constructor(page) {
    super(page);

    this.productInfoSection = page.locator('.product-information');
    this.productName = page.locator('.product-information h2');
    this.productCategory = page.locator('.product-information p:has-text("Category:")');
    this.productPrice = page.locator('.product-information span span');
    this.productAvailability = page.locator('.product-information p:has-text("Availability:")');
    this.productCondition = page.locator('.product-information p:has-text("Condition:")');
    this.productBrand = page.locator('.product-information p:has-text("Brand:")');
    this.quantityInput = page.locator('#quantity');
    this.addToCartButton = page.locator('button.cart');
  }

  async verifyProductDetailsVisible() {
    await expect(this.page).toHaveURL(/\/product_details\//);
    await expect(this.productInfoSection).toBeVisible();
    await expect(this.productName).toBeVisible();
    await expect(this.productCategory).toBeVisible();
    await expect(this.productPrice).toBeVisible();
    await expect(this.productAvailability).toBeVisible();
    await expect(this.productCondition).toBeVisible();
    await expect(this.productBrand).toBeVisible();
  }
}

module.exports = ProductDetailPage;
