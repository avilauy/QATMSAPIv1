const endpoints = require('../endpoints');
const { buildHeaders } = require('../utils/headerBuilder');

class FilesClient {
  constructor(request) {
    this.request = request;
  }

  async getFiles({ serialNo, apiKeyOverride, customHeaders = {} } = {}) {
    const endpoint = endpoints.files.getFiles(serialNo);

    return await this.request.get(endpoint, {
      headers: buildHeaders({ apiKeyOverride, customHeaders })
    });
  }
}

module.exports = FilesClient;