const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 're5m5u',
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
