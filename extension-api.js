const extensionApi = typeof browser !== "undefined" ? browser : chrome;
const usesPromiseApi = typeof browser !== "undefined";

const getSettings = (defaults) => {
  if (usesPromiseApi) {
    return extensionApi.storage.sync.get(defaults);
  }

  return new Promise((resolve, reject) => {
    extensionApi.storage.sync.get(defaults, (settings) => {
      const error = extensionApi.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve(settings);
    });
  });
};

const setSettings = (values) => {
  if (usesPromiseApi) {
    return extensionApi.storage.sync.set(values);
  }

  return new Promise((resolve, reject) => {
    extensionApi.storage.sync.set(values, () => {
      const error = extensionApi.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve();
    });
  });
};

globalThis.rvxcatStorage = {
  get: getSettings,
  set: setSettings,
  onChanged: extensionApi.storage.onChanged
};
