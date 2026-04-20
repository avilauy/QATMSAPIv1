require('dotenv').config();

const { defineConfig } = require('@playwright/test');
const ENV = require('./config/env');

module.exports = defineConfig({
  use: {
    baseURL: ENV.BASE_URL
  },
  reporter: [
    ['list'],
    ['allure-playwright']
  ]
});