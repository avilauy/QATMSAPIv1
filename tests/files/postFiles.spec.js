const { test, expect } = require('@playwright/test');

const PosFilesClient = require('../../api/clients/posFilesClient');
const endpoints = require('../../api/endpoints');
const { validateStatus } = require('../../api/utils/responseValidator');

const testData = require('../../data/files/postFiles.json');

test.describe('POST /files (data-driven)', () => {

  testData.forEach((data) => {

    test(data.testName, async ({ request }) => {

      const client = new PosFilesClient(request);

      // ✅ SIEMPRE ejecutar contra la API (no cortar en client)
      const response = await client.postFile({
        serialNo: data.serialNo,
        apiKeyOverride: data.apiKeyOverride,
        filePath: data.filePath
      });

      console.log(
        'ENDPOINT:',
        `${endpoints.files.postFiles(data.serialNo)}?applyConfig=1`
      );
      console.log('FILE PATH:', data.filePath);
      console.log('STATUS:', response.status());

      // ✅ Validación de status HTTP
      validateStatus(response, data.expectedStatus);

      let responseBody = null;
      const contentType = response.headers()['content-type'] || '';

      if (contentType.includes('application/json')) {
        responseBody = await response.json();
      }

      console.log('RESPONSE BODY:', responseBody);

      // ✅ Caso donde explícitamente no esperás body
      if (data.expectBody === false) {
        expect(responseBody).toBeNull();
        return;
      }

      // ✅ Validaciones basadas en contrato Swagger
      if (responseBody) {

        // 🔹 statusReturn SIEMPRE debe existir
        expect(responseBody).toHaveProperty('statusReturn');

        const statusReturn = responseBody.statusReturn;

        // 🔹 responseCode
        if (data.expectedCode) {
          expect(statusReturn.responseCode)
            .toBe(data.expectedCode);
        }

        // 🔹 responseStatus
        if (data.expectedResponseStatus) {
          expect(statusReturn.responseStatus)
            .toBe(data.expectedResponseStatus);
        }

        // 🔹 responseMessage (parcial)
        if (data.expectedErrorMessage) {
          expect(statusReturn.responseMessage)
            .toContain(data.expectedErrorMessage);
        }

        // 🔹 Validación adicional SOLO en éxito (200)
        if (data.expectedStatus === 200) {
          expect(responseBody).toHaveProperty('file');

          const file = responseBody.file;

          expect(file).toHaveProperty('serialNumber', data.serialNo);
          expect(file).toHaveProperty('fileName');
        }
      }

    });

  });

});