const { test, expect } = require('@playwright/test');
const DevicesClient = require('../../api/clients/devicesClient');
const { validateStatus } = require('../../api/utils/responseValidator');
const testData = require('../../data/devices/getDevices');

test.describe('GET /devices (data-driven)', () => {
  for (const data of testData) {
    test(`${data.testName}`, async ({ request }) => {
      const client = new DevicesClient(request);

      const response = await client.getDevices({
        apiKeyOverride: data.apiKeyOverride,
        queryParams: data.queryParams
      });

      const queryString = new URLSearchParams(data.queryParams || {}).toString();
      const finalEndpoint = queryString
        ? `/api/v1/devices?${queryString}`
        : '/api/v1/devices';

      console.log('ENDPOINT:', finalEndpoint);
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

      if (data.expectedStatus === 200 && data.expectedCode === '00') {
        expect(
          body?.devices ??
          body?.deviceList ??
          body?.devicesList ??
          body?.getDevicesListResponse
        ).toBeDefined();
      }
    });
  }
});