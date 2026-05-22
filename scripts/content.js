function checkAndRedirect() {
  const url = window.location.href;
  const isShorts = url.includes("youtube.com/shorts");
  const isReels = url.includes("instagram.com/reels");

  if (!isShorts && !isReels) return;

  chrome.storage.local.get("disabledUntil", (data) => {
    if (data.disabledUntil && data.disabledUntil > Date.now()) return;

    if (isShorts) window.location.href = "https://www.youtube.com/";
    else if (isReels) window.location.href = "https://www.instagram.com/";
  });
}

// Check on initial load
checkAndRedirect();

// YouTube fires this event on every internal SPA navigation
document.addEventListener("yt-navigate-finish", () => {
  checkAndRedirect();
});

// Instagram (React SPA): watch for any DOM mutation and check if URL changed
let lastUrl = location.href;
new MutationObserver(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    checkAndRedirect();
  }
}).observe(document.documentElement, { childList: true, subtree: true });

