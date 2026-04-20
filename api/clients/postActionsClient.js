const endpoints = require('../endpoints');
const { buildHeaders } = require('../utils/headerBuilder');

class PostActionsClient {
  constructor(request) {
    this.request = request;
  }

  async postActions({ serialNo, apiKeyOverride, body }) {
    const endpoint = endpoints.actions.postActions(serialNo);

    if (!body) {
      throw new Error('Body is required for POST /actions');
    }

    return await this.request.post(endpoint, {
      headers: buildHeaders({ apiKeyOverride }),
      data: body
    });
  }
}

module.exports = PostActionsClient;