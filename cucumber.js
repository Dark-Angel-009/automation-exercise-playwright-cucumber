/**
 * Cucumber.js Configuration File
 * Acts like a Test Runner (similar to TestRunner.java in JUnit/TestNG).
 * Defines where feature files, step definitions, hooks, and reports live.
 */

const common = {
  // Location of all Gherkin feature files
  paths: ['features/**/*.feature'],

  // Files Cucumber must load before running scenarios (step definitions + hooks/world)
  require: ['step-definitions/**/*.js', 'support/**/*.js'],

  // Output formats: clean progress bar in terminal + built-in HTML report
  format: [
    'progress-bar',
    'html:reports/cucumber-report.html',
  ],

  // Use modern async/await syntax if Cucumber ever suggests missing step snippets
  formatOptions: {
    snippetInterface: 'async-await',
  },

  // Default parameters passed into CustomWorld (headless mode by default)
  worldParameters: {
    headless: true,
  },
};

module.exports = {
  // Runs with: npm test
  default: common,

  // Runs with: npm run test:headed (opens a visible Chromium browser window)
  headed: {
    ...common,
    worldParameters: {
      headless: false,
    },
  },
};
