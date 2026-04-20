const { expect } = require('@playwright/test');

function validateStatus(response, expectedStatus) {
  expect(response.status()).toBe(expectedStatus);
}

async function validateSchema(response, schema) {
  const body = await response.json();

  for (const key of Object.keys(schema)) {
    expect(body).toHaveProperty(key);
  }
}

module.exports = {
  validateStatus,
  validateSchema
};