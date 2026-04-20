const endpoints = require('../endpoints');
const { buildHeaders } = require('../utils/headerBuilder');

class ActionsClient {
  constructor(request) {
    this.request = request;
  }

  async getActions({ serialNo, apiKeyOverride } = {}) {
    const endpoint = endpoints.actions.getActions(serialNo);

    return await this.request.get(endpoint, {
      headers: buildHeaders({ apiKeyOverride })
    });
  }
}

module.exports = ActionsClient;