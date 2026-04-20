const ENV = require('../../config/env');

function buildHeaders({ apiKeyOverride, customHeaders = {} } = {}) {
  const finalApiKey = apiKeyOverride || ENV.API_KEY;

  if (!finalApiKey) {
    throw new Error('API_KEY is missing (apiKeyOverride or ENV.API_KEY)');
  }

  return {
    'Content-Type': ENV.CONTENT_TYPE || 'application/json',
    'Accept': 'application/json',

    // 🔴 CRÍTICO: este es el header real del backend (Swagger + Postman)
    apikey: finalApiKey,

    // tracking / trazabilidad (igual que Postman)
    messageID: `msg-${Date.now()}`,
    messageDT: new Date().toISOString(),

    // extensibilidad (headers opcionales por test)
    ...customHeaders
  };
}

module.exports = { buildHeaders };