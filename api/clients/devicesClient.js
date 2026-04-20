const endpoints = require('../endpoints');
const { buildHeaders } = require('../utils/headerBuilder');

class DevicesClient {
  constructor(request) {
    this.request = request;
  }

  async getDevices({
    apiKeyOverride,
    queryParams = {},
    customHeaders = {}
  } = {}) {
    const endpoint = endpoints.devices.getDevices();

    return await this.request.get(endpoint, {
      headers: buildHeaders({ apiKeyOverride, customHeaders }),
      params: queryParams
    });
  }
}

module.exports = DevicesClient;