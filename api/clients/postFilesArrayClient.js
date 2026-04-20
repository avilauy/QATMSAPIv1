const endpoints = require('../endpoints');
const { buildHeaders } = require('../utils/headerBuilder');

class PostFilesArrayClient {
  constructor(request) {
    this.request = request;
  }

  async postFilesArray({
    serialNo,
    apiKeyOverride,
    body,
    customHeaders = {}
  } = {}) {
    const endpoint = endpoints.files.postFilesArray(serialNo);

    return await this.request.post(endpoint, {
      headers: buildHeaders({ apiKeyOverride, customHeaders }),
      data: body
    });
  }
}

module.exports = PostFilesArrayClient;