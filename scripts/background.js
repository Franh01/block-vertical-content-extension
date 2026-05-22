// Escuchar todos los cambios de navegación
chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    const url = details.url;
    console.log("🔍 URL detectada:", url);

    // YouTube Shorts
    if (
      url.includes("youtube.com/shorts") ||
      url.includes("www.youtube.com/shorts")
    ) {
      console.log("🎬 Redirigiendo YouTube Shorts");
      return { redirectUrl: "https://www.youtube.com/" };
    }

    // Instagram Reels
    if (
      url.includes("instagram.com/reels") ||
      url.includes("www.instagram.com/reels")
    ) {
      console.log("📷 Redirigiendo Instagram Reels");
      return { redirectUrl: "https://www.instagram.com/" };
    }
  },
  {
    urls: [
      "https://youtube.com/shorts/*",
      "https://www.youtube.com/shorts/*",
      "https://instagram.com/reels/*",
      "https://www.instagram.com/reels/*",
    ],
    types: ["main_frame"],
  },
  ["blocking"],
);

console.log("✅ Background service worker cargado");
