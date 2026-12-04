Feature: Products Search, Details, and Shopping Cart
  As a shopper on Automation Exercise
  I want to search products, view product details, add items to cart, verify cart details, and remove items
  So that I can manage my shopping cart before checkout

  @smoke @products
  Scenario: Search for an existing product
    Given the user is on the Home page
    When the user navigates to the Products page
    And the user searches for product "Blue Top"
    Then the Searched Products heading should be visible
    And the search results should contain "Blue Top"

  @products
  Scenario: View product details
    Given the user is on the Home page
    When the user navigates to the Products page
    And the user opens the details page for the first product
    Then the product details page should display name, category, price, availability, condition, and brand

  @smoke @cart
  Scenario: Add a product to the shopping cart
    Given the user is on the Home page
    When the user navigates to the Products page
    And the user adds product "Blue Top" to the cart
    Then the product added confirmation modal should appear

  @cart
  Scenario: Verify product details in the shopping cart
    Given the user has added product "Blue Top" to the cart
    When the user opens the Cart page from the confirmation modal
    Then the cart should display product "Blue Top" with price "Rs. 500", quantity "1", and total "Rs. 500"

  @cart
  Scenario: Remove a product from the shopping cart
    Given the user has added product "Blue Top" to the cart
    When the user opens the Cart page from the confirmation modal
    And the user removes product "Blue Top" from the cart
    Then the cart should be empty
