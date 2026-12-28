const applyMotionPreference = (reduceMotion) => {
  document.documentElement.toggleAttribute("data-rvxcat-reduce-motion", reduceMotion);
};

rvxcatStorage.get({ reduceMotion: false }).then((settings) => {
  applyMotionPreference(settings.reduceMotion);
}).catch((error) => {
  console.error("RVXCat could not load the motion preference.", error);
});

rvxcatStorage.onChanged.addListener((changes, areaName) => {
  if (areaName === "sync" && changes.reduceMotion) {
    applyMotionPreference(changes.reduceMotion.newValue);
  }
});
