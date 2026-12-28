const motionToggle = document.querySelector("#reduce-motion");
const status = document.querySelector("#status");

chrome.storage.sync.get({ reduceMotion: false }, (settings) => {
  if (chrome.runtime.lastError) {
    status.textContent = "Could not load your preference.";
    return;
  }
  motionToggle.checked = settings.reduceMotion;
  motionToggle.disabled = false;
});

motionToggle.addEventListener("change", () => {
  const reduceMotion = motionToggle.checked;
  chrome.storage.sync.set({ reduceMotion }, () => {
    if (chrome.runtime.lastError) {
      status.textContent = "Could not save your preference.";
      motionToggle.checked = !reduceMotion;
      return;
    }
    status.textContent = reduceMotion ? "Preference enabled." : "Preference disabled.";
  });
});
