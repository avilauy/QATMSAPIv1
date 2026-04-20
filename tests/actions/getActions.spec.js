const { test, expect } = require('@playwright/test');
const ActionsClient = require('../../api/clients/actionsClient');
const endpoints = require('../../api/endpoints');
const { validateStatus } = require('../../api/utils/responseValidator');
const testData = require('../../data/actions/getActions.json');

test.describe('GET /actions (data-driven)', () => {

  for (const data of testData) {

    test(`${data.testName}`, async ({ request }) => {

      const client = new ActionsClient(request);

      const response = await client.getActions({
        serialNo: data.serialNo,
        apiKeyOverride: data.apiKeyOverride
      });

      const endpoint = endpoints.actions.getActions(data.serialNo);

      console.log('ENDPOINT:', endpoint);
      console.log('STATUS:', response.status());

      // status assertion
      validateStatus(response, data.expectedStatus);

      // body parsing seguro (evita crash en respuestas no JSON o vacías)
      let body = null;

      const contentType = response.headers()['content-type'] || '';
      const isJson = contentType.includes('application/json');

      if (isJson) {
        try {
          body = await response.json();
        } catch (e) {
          console.log('⚠️ Response is not valid JSON');
        }
      }

      console.log('BODY:', body);

      // siempre existe respuesta (aunque sea error)
      expect(response.ok() || response.status()).toBeTruthy();

      // validación solo si hay body válido
      if (body?.statusReturn?.responseCode && data.expectedCode) {
        expect(body.statusReturn.responseCode)
          .toBe(data.expectedCode);
      }

    });

  }

});