const endpoints = require('../endpoints');
const { buildHeaders } = require('../utils/headerBuilder');

class AllActionsWithFiltersClient {
  constructor(request) {
    this.request = request;
  }

  async getAllActionsWithFilters({ serialNo, apiKeyOverride, query = {} }) {
    const endpoint = endpoints.actions.getAllActionsWithFilters(serialNo);

    return await this.request.get(endpoint, {
      headers: buildHeaders({ apiKeyOverride }),
      params: query
    });
  }
}

module.exports = AllActionsWithFiltersClient;