const slider = document.getElementById("slider");
const percentText = document.getElementById("percent");

chrome.storage.local.get(["percent", "lastUpdate"], data => {
  let percent = data.percent ?? 90;
  let lastUpdate = data.lastUpdate ?? Date.now();

  const daysPassed = Math.floor(
    (Date.now() - lastUpdate) / (1000 * 60 * 60 * 24)
  );

  if (daysPassed > 0) {
    percent = Math.min(100, percent + daysPassed);
    chrome.storage.local.set({
      percent,
      lastUpdate: Date.now()
    });
  }

  slider.value = percent;
  percentText.textContent = percent;
});

slider.addEventListener("input", () => {
  const value = Number(slider.value);
  percentText.textContent = value;

  chrome.storage.local.set({
    percent: value,
    lastUpdate: Date.now()
  });
});
