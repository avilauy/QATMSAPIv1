const { test, expect } = require('@playwright/test');
const PostFilesArrayClient = require('../../api/clients/postFilesArrayClient');
const { validateStatus } = require('../../api/utils/responseValidator');
const testData = require('../../data/files/postFilesArray.json');

test.describe('POST /filesArray (data-driven)', () => {

  for (const data of testData) {
    test(`${data.testName}`, async ({ request }) => {
      const client = new PostFilesArrayClient(request);

      const response = await client.postFilesArray({
        serialNo: data.serialNo,
        apiKeyOverride: data.apiKeyOverride,
        body: data.body
      });

      console.log('ENDPOINT:', `/api/v1/devices/${data.serialNo}/filesArray`);
      console.log('REQUEST BODY:', JSON.stringify(data.body, null, 2));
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