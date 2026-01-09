const ROCK_IMAGES = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLZ7g9rmmqnmKiszX1hrDpRB60zyd6p-V1Gg&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNnBDerOjzhZc4TBlF7TFsh8OnuAQ1TgTrTA&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxRmEVv3zxPsraNW5Ki9rYaiKWCYGPo4WdxQ&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkUWV_oUwq5zpCI1n4_HoBPAS0sU3rDUOjig&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcOWghW0DkChWHeJLf5lPRDzpzV8xcarAhEg&s"
];

function replaceImages(percent) {
  document.querySelectorAll("img").forEach(img => {
    if (img.dataset.rocked) return;

    if (Math.random() * 100 <= percent) {
      img.src =
        ROCK_IMAGES[Math.floor(Math.random() * ROCK_IMAGES.length)];
      img.srcset = "";
      img.dataset.rocked = "true";
      img.style.objectFit = "cover";
    }
  });
}

chrome.storage.local.get("percent", data => {
  const percent = data.percent ?? 90;
  replaceImages(percent);

  const observer = new MutationObserver(() => {
    replaceImages(percent);
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
});
