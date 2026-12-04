/**
 * Project Configuration & Test Data Helpers
 * Keeps URLs, timeouts, browser options, and sample test data in one place.
 */

/**
 * Generates a unique test user object for every registration scenario.
 * Why? Automation Exercise is a shared public practice site — using a fixed email
 * fails with "Email Address already exist!" if that account already exists.
 */
function createUniqueUser() {
  const uniqueId = `${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  return {
    name: `QA Learner ${uniqueId}`,
    email: `qa.learner.${uniqueId}@example.com`,
    password: 'Password@123',
    title: 'Mr',
    birthDay: '15',
    birthMonth: '6',
    birthYear: '1998',
    firstName: 'QA',
    lastName: 'Learner',
    company: 'Practice QA Labs',
    address1: '123 Testing Street',
    country: 'India',
    state: 'Maharashtra',
    city: 'Pune',
    zipcode: '411001',
    mobileNumber: '9876543210',
  };
}

module.exports = {
  // Base URL of the application under test
  baseUrl: 'https://automationexercise.com',

  // Timeouts in milliseconds
  stepTimeout: 30000,       // Max time for a single Cucumber step (30 seconds)
  navigationTimeout: 25000, // Max time for page.goto()
  actionTimeout: 15000,     // Max time for Playwright clicks/fills

  // Optional slow motion (ms) when running in headed mode so you can watch steps
  slowMo: 0,

  // Helper to generate fresh registration/login test data
  createUniqueUser,
};
