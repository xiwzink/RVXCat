const motionToggle = document.querySelector("#reduce-motion");
const status = document.querySelector("#status");

rvxcatStorage.get({ reduceMotion: false }).then((settings) => {
  motionToggle.checked = settings.reduceMotion;
  motionToggle.disabled = false;
}).catch(() => {
  status.textContent = "Could not load your preference.";
});

motionToggle.addEventListener("change", () => {
  const reduceMotion = motionToggle.checked;
  rvxcatStorage.set({ reduceMotion }).then(() => {
    status.textContent = reduceMotion ? "Preference enabled." : "Preference disabled.";
  }).catch(() => {
    status.textContent = "Could not save your preference.";
    motionToggle.checked = !reduceMotion;
  });
});
