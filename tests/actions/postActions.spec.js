const { test, expect } = require('@playwright/test');

const PostActionsClient = require('../../api/clients/postActionsClient');
const endpoints = require('../../api/endpoints');
const { validateStatus } = require('../../api/utils/responseValidator');

const testData = require('../../data/actions/postActions.json');

test.describe('POST /actions (data-driven + business validation)', () => {

  testData.forEach((data) => {

    test(data.testName, async ({ request }) => {

      const client = new PostActionsClient(request);

      const response = await client.postActions({
        serialNo: data.serialNo,
        apiKeyOverride: data.apiKeyOverride,
        body: data.body
      });

      console.log('ENDPOINT:', endpoints.actions.postActions(data.serialNo));
      console.log('REQUEST BODY:', JSON.stringify(data.body, null, 2));
      console.log('STATUS:', response.status());

      validateStatus(response, data.expectedStatus);

      // 🔹 SAFE PARSE
      const responseBody = await response.json().catch(() => null);

      console.log('RESPONSE BODY:', responseBody);

      // =========================================================
      // 🧠 CASO: RESPUESTA SIN BODY
      // =========================================================
      if (data.expectBody === false) {
        expect(responseBody).toBeNull();
        return;
      }

      // 🔹 VALIDACIÓN BASE
      expect(responseBody).toBeDefined();
      expect(responseBody).toHaveProperty('statusReturn');

      const statusReturn = responseBody.statusReturn;

      expect(statusReturn).toHaveProperty('responseCode');
      expect(statusReturn).toHaveProperty('responseStatus');
      expect(statusReturn).toHaveProperty('responseMessage');

      // =========================================================
      // 🔹 VALIDACIONES DINÁMICAS (DATA-DRIVEN REAL)
      // =========================================================

      if (data.expectedCode) {
        expect(statusReturn.responseCode).toBe(data.expectedCode);
      }

      if (data.expectedResponseStatus) {
        expect(statusReturn.responseStatus)
          .toBe(data.expectedResponseStatus);
      }

      if (data.expectedErrorMessage) {
        expect(statusReturn.responseMessage)
          .toContain(data.expectedErrorMessage);
      }

      // =========================================================
      // 🧠 REGLAS DE NEGOCIO
      // =========================================================

      // ✔ Caso: acción existente (NO es error)
      if (data.allowExistingAction) {
        expect(statusReturn.responseMessage)
          .toMatch(/already exists/i);
      }

      // ✔ Validar creación de acción
      if (data.validateActionCreated) {
        expect(responseBody.actionId).toBeDefined();
      } else {
        expect(responseBody.actionId).toBeFalsy();
      }

    });

  });

});