
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'b3evag',
  e2e: {
    baseUrl: "https://petstore.swagger.io/v2",
    retries: 1,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
  },
  video: false,
  screenshotOnRunFailure: true,
});