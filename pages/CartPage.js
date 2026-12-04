/**
 * CartPage Page Object
 * Represents https://automationexercise.com/view_cart
 */

const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);

    this.cartTable = page.locator('#cart_info_table');
    this.emptyCartMessage = page.locator('#empty_cart');
  }

  /**
   * Returns the table row locator for a given product name.
   */
  getProductRow(productName) {
    return this.cartTable.locator('tbody tr').filter({ hasText: productName }).first();
  }

  async verifyCartPageLoaded() {
    await expect(this.page).toHaveURL(/\/view_cart/);
  }

  async verifyProductInCart(productName, expectedPrice, expectedQuantity, expectedTotal) {
    const row = this.getProductRow(productName);
    await expect(row).toBeVisible();

    await expect(row.locator('td.cart_description h4 a')).toHaveText(productName);
    await expect(row.locator('td.cart_price p')).toHaveText(expectedPrice);
    await expect(row.locator('td.cart_quantity button')).toHaveText(expectedQuantity);
    await expect(row.locator('td.cart_total p')).toHaveText(expectedTotal);
  }

  async removeProductFromCart(productName) {
    const row = this.getProductRow(productName);
    await expect(row).toBeVisible();

    const deleteButton = row.locator('a.cart_quantity_delete');
    await this.clickElement(deleteButton);
  }

  async verifyCartIsEmpty() {
    await expect(this.emptyCartMessage).toBeVisible();
    await expect(this.emptyCartMessage).toContainText('Cart is empty!');
  }
}

module.exports = CartPage;
