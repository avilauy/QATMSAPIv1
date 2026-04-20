const { test, expect } = require('@playwright/test');
const PostDevicesClient = require('../../api/clients/postDevicesClient');
const { validateStatus } = require('../../api/utils/responseValidator');
const testData = require('../../data/devices/postDevices.json');

function buildDynamicBody(body = {}, testIndex = 0) {
  if (!body || typeof body !== 'object') {
    return body;
  }

  const timestamp = Date.now().toString().slice(-6);
  const suffix = `${timestamp}${String(testIndex).padStart(2, '0')}`.slice(-8);
  const dynamicSerial = `Q296${suffix}`;
  const dynamicName = suffix;

  return {
    ...body,
    serialNumber:
      body.serialNumber === '__DYNAMIC_SERIAL__'
        ? dynamicSerial
        : body.serialNumber,
    name:
      body.name === '__DYNAMIC_NAME__'
        ? dynamicName
        : body.name
  };
}

test.describe('POST /devices (data-driven)', () => {
  testData.forEach((data, index) => {
    test(data.testName, async ({ request }) => {
      const client = new PostDevicesClient(request);
      const requestBody = buildDynamicBody(data.body, index);

      console.log('ENDPOINT:', '/api/v1/devices');
      console.log('REQUEST BODY:', JSON.stringify(requestBody, null, 2));

      const response = await client.postDevices({
        apiKeyOverride: data.apiKeyOverride,
        body: requestBody
      });

      console.log('STATUS:', response.status());

      const rawText = await response.text();
      console.log('RAW RESPONSE:', rawText);

      let body = null;
      try {
        body = rawText ? JSON.parse(rawText) : null;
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

      if (data.expectedStatus === 200 && data.expectedCode === '00') {
        expect(body).toBeTruthy();

        const responseStatus =
          body?.statusReturn?.responseStatus ??
          body?.StatusReturn?.ResponseStatus;

        expect(responseStatus).toBe('OK');
      }

      if (
        data.testName === 'Devices/POST happy_path' ||
        data.testName === 'Devices/POST body_minimo'
      ) {
        console.log('SERIAL USED:', requestBody?.serialNumber);
        console.log('NAME USED:', requestBody?.name);
      }
    });
  });
});