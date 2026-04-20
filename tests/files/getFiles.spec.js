const { test, expect } = require('@playwright/test');
const FilesClient = require('../../api/clients/filesClient');
const { validateStatus } = require('../../api/utils/responseValidator');
const testData = require('../../data/files/getFiles');

test.describe('GET /files (data-driven)', () => {
  for (const data of testData) {
    test(`${data.testName}`, async ({ request }) => {
      const client = new FilesClient(request);

      const response = await client.getFiles({
        serialNo: data.serialNo,
        apiKeyOverride: data.apiKeyOverride
      });

      console.log('ENDPOINT:', `/api/v1/devices/${data.serialNo}/files`);
      console.log('STATUS:', response.status());

      const rawText = await response.text();
      console.log('RAW RESPONSE:', rawText);

      let body = null;
      try {
        body = JSON.parse(rawText);
      } catch (e) {
        console.log('⚠️ Response is not valid JSON');
      }

      console.log('BODY:', body);

      validateStatus(response, data.expectedStatus);

      if (data.expectedCode) {
        const responseCode =
          body?.statusReturn?.responseCode ??
          body?.StatusReturn?.ResponseCode;

        expect(responseCode).toBe(data.expectedCode);
      }
    });
  }
});