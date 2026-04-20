const endpoints = require('../endpoints');
const { buildHeaders } = require('../utils/headerBuilder');
const fs = require('fs');
const path = require('path');

class PosFilesClient {
  constructor(request) {
    this.request = request;
  }

  /**
   * POST /api/v1/devices/{serialNo}/files
   * Envía archivo en base64 (JSON)
   */
  async postFile({
    serialNo,
    apiKeyOverride,
    filePath,
    applyConfig = true,
    rawBody // 👈 permite tests negativos controlados
  }) {
    if (!serialNo) {
      throw new Error('serialNo es requerido');
    }

    const applyConfigValue = applyConfig ? 1 : 0;
    const endpoint = `${endpoints.files.postFiles(serialNo)}?applyConfig=${applyConfigValue}`;

    let body;

    // ✅ Caso 1: enviar body crudo (para tests negativos)
    if (rawBody) {
      body = rawBody;
    } else {
      // ⚠️ NO bloqueamos filePath → dejamos que falle contra backend si corresponde
      let fileName = '';
      let fileData = '';
      let encodedFileSize = '0';

      if (filePath) {
        try {
          const fileBuffer = fs.readFileSync(filePath);

          fileName = path.basename(filePath);
          fileData = fileBuffer.toString('base64');
          encodedFileSize = fileBuffer.length.toString();
        } catch (error) {
          // ⚠️ Si el archivo no existe → simulamos payload inválido
          fileName = path.basename(filePath || 'invalid.file');
          fileData = '';
          encodedFileSize = '0';
        }
      }

      body = {
        fileName,
        encodedFileSize,
        fileData
      };
    }

    // Logging útil para debugging
    console.log('REQUEST BODY:', {
      ...body,
      fileData: body.fileData ? '[BASE64]' : ''
    });

    const response = await this.request.post(endpoint, {
      headers: {
        ...buildHeaders({ apiKeyOverride })
      },
      data: body
    });

    return response;
  }
}

module.exports = PosFilesClient;