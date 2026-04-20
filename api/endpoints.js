const endpoints = {
  devices: {
    getDevices: () => `/api/v1/devices`,
    postDevices: () => `/api/v1/devices`
  },

  actions: {
    getActions: (serialNo) =>
      `/api/v1/devices/${serialNo}/actions`,

    postActions: (serialNo) =>
      `/api/v1/devices/${serialNo}/actions`,

    getAllActionsWithFilters: (serialNo) =>
      `/api/v1/devices/${serialNo}/allActionsWithFilters`
  },

  files: {
    postFiles: (serialNo) =>
      `/api/v1/devices/${serialNo}/files`,

    postFilesArray: (serialNo) =>
      `/api/v1/devices/${serialNo}/filesArray`,

    getFiles: (serialNo) =>
      `/api/v1/devices/${serialNo}/files`
  }
};

module.exports = endpoints;