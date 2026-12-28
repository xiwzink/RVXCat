const applyMotionPreference = (reduceMotion) => {
  document.documentElement.toggleAttribute("data-rvxcat-reduce-motion", reduceMotion);
};

chrome.storage.sync.get({ reduceMotion: false }, (settings) => {
  if (chrome.runtime.lastError) {
    console.error("RVXCat could not load the motion preference.");
    return;
  }
  applyMotionPreference(settings.reduceMotion);
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === "sync" && changes.reduceMotion) {
    applyMotionPreference(changes.reduceMotion.newValue);
  }
});
