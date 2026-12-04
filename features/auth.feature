Feature: User Authentication (Register, Login, Logout)
  As a shopper on Automation Exercise
  I want to register, log in with valid/invalid credentials, and log out
  So that my account access works securely

  @smoke @auth
  Scenario: Register a new user account successfully
    Given the user is on the Home page
    When the user navigates to the Signup and Login page
    And the user registers a new unique user account
    Then the account should be created successfully
    And the user should be logged in with the registered name
    When the user deletes the test account
    Then the account should be deleted successfully

  @auth
  Scenario: Login with valid credentials
    Given a newly registered user is logged out
    When the user logs in with the registered user credentials
    Then the user should be logged in with the registered name
    When the user deletes the test account
    Then the account should be deleted successfully

  @auth
  Scenario: Display error message for invalid login credentials
    Given the user is on the Home page
    When the user navigates to the Signup and Login page
    And the user attempts to login with email "wrong.user.99999@example.com" and password "WrongPassword123"
    Then an invalid login error message should be displayed

  @auth
  Scenario: Logout an authenticated user
    Given a newly registered user is logged in
    When the user clicks the Logout link
    Then the user should be redirected to the Login page
