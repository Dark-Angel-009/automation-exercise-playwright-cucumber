Feature: Home Page Verification
  As a visitor on Automation Exercise
  I want to verify that the Home page loads properly
  So that I can browse products and access my account

  @smoke @home
  Scenario: Verify Home page loads with main sections and navigation links
    Given the user is on the Home page
    Then the Home page should load with all main elements visible
