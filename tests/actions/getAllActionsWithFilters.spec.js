const { test, expect } = require('@playwright/test');
const AllActionsWithFiltersClient = require('../../api/clients/allActionsWithFiltersClient');
const endpoints = require('../../api/endpoints');
const { validateStatus } = require('../../api/utils/responseValidator');

const testData = require('../../data/actions/getAllActionsWithFilters');

test.describe('GET /allActionsWithFilters (data-driven)', () => {

  testData.forEach((data) => {

    test(data.testName, async ({ request }) => {

      const client = new AllActionsWithFiltersClient(request);

      const response = await client.getAllActionsWithFilters({
        serialNo: data.serialNo,
        apiKeyOverride: data.apiKeyOverride,
        query: data.query
      });

      console.log(
        'ENDPOINT:',
        endpoints.actions.getAllActionsWithFilters(data.serialNo)
      );

      console.log('STATUS:', response.status());

      validateStatus(response, data.expectedStatus);

      const body = await response.json().catch(() => null);

      console.log('BODY:', body);

      expect(body).toBeDefined();

      if (body?.statusReturn?.responseCode && data.expectedCode) {
        expect(body.statusReturn.responseCode)
          .toBe(data.expectedCode);
      }

    });

  });

});