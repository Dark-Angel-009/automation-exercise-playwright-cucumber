/**
 * SignupPage Page Object
 * Represents /signup (Account & Address Information form)
 * plus the /account_created and /delete_account confirmation pages.
 */

const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class SignupPage extends BasePage {
  constructor(page) {
    super(page);

    // Account Information form locators
    this.enterAccountInfoHeading = page.locator('h2:has-text("Enter Account Information")');
    this.titleMrRadio = page.locator('#id_gender1');
    this.titleMrsRadio = page.locator('#id_gender2');
    this.passwordInput = page.locator('[data-qa="password"]');
    this.birthDaySelect = page.locator('[data-qa="days"]');
    this.birthMonthSelect = page.locator('[data-qa="months"]');
    this.birthYearSelect = page.locator('[data-qa="years"]');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.specialOffersCheckbox = page.locator('#optin');

    // Address Information form locators
    this.firstNameInput = page.locator('[data-qa="first_name"]');
    this.lastNameInput = page.locator('[data-qa="last_name"]');
    this.companyInput = page.locator('[data-qa="company"]');
    this.address1Input = page.locator('[data-qa="address"]');
    this.countrySelect = page.locator('[data-qa="country"]');
    this.stateInput = page.locator('[data-qa="state"]');
    this.cityInput = page.locator('[data-qa="city"]');
    this.zipcodeInput = page.locator('[data-qa="zipcode"]');
    this.mobileNumberInput = page.locator('[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');

    // Confirmation page locators
    this.accountCreatedHeading = page.locator('[data-qa="account-created"]');
    this.accountDeletedHeading = page.locator('[data-qa="account-deleted"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
  }

  async fillRegistrationForm(user) {
    await expect(this.enterAccountInfoHeading).toBeVisible();

    if (user.title === 'Mrs') {
      await this.titleMrsRadio.check();
    } else {
      await this.titleMrRadio.check();
    }

    await this.fillInput(this.passwordInput, user.password);
    await this.birthDaySelect.selectOption(user.birthDay);
    await this.birthMonthSelect.selectOption(user.birthMonth);
    await this.birthYearSelect.selectOption(user.birthYear);

    await this.newsletterCheckbox.check();
    await this.specialOffersCheckbox.check();

    await this.fillInput(this.firstNameInput, user.firstName);
    await this.fillInput(this.lastNameInput, user.lastName);
    await this.fillInput(this.companyInput, user.company);
    await this.fillInput(this.address1Input, user.address1);
    await this.countrySelect.selectOption(user.country);
    await this.fillInput(this.stateInput, user.state);
    await this.fillInput(this.cityInput, user.city);
    await this.fillInput(this.zipcodeInput, user.zipcode);
    await this.fillInput(this.mobileNumberInput, user.mobileNumber);

    await this.clickElement(this.createAccountButton);
  }

  async verifyAccountCreated() {
    await expect(this.page).toHaveURL(/\/account_created/);
    await expect(this.accountCreatedHeading).toBeVisible();
    await expect(this.accountCreatedHeading).toContainText(/Account Created!/i);
  }

  async clickContinue() {
    await this.clickElement(this.continueButton);
  }

  async verifyAccountDeleted() {
    await expect(this.page).toHaveURL(/\/delete_account/);
    await expect(this.accountDeletedHeading).toBeVisible();
    await expect(this.accountDeletedHeading).toContainText(/Account Deleted!/i);
  }
}

module.exports = SignupPage;
