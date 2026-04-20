const endpoints = require('../endpoints');
const { buildHeaders } = require('../utils/headerBuilder');

class PostDevicesClient {
  constructor(request) {
    this.request = request;
  }

  async postDevices({
    apiKeyOverride,
    body,
    customHeaders = {}
  } = {}) {
    const endpoint = endpoints.devices.postDevices();

    return await this.request.post(endpoint, {
      headers: buildHeaders({ apiKeyOverride, customHeaders }),
      data: body
    });
  }
}

module.exports = PostDevicesClient;