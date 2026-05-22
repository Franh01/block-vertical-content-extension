const DISABLE_DURATION = 3 * 60 * 1000;

const btn = document.getElementById("toggle-btn");
const dot = document.getElementById("status-dot");
const statusText = document.getElementById("status-text");
const countdown = document.getElementById("countdown");

let countdownInterval = null;

function updateUI(disabledUntil) {
  const isDisabled = disabledUntil && disabledUntil > Date.now();

  if (isDisabled) {
    dot.className = "dot disabled";
    statusText.textContent = "Desactivada temporalmente";
    btn.textContent = "Reactivar ahora";
    btn.className = "btn reactivate";
    countdown.style.display = "block";
    startCountdown(disabledUntil);
  } else {
    dot.className = "dot active";
    statusText.textContent = "Activa";
    btn.textContent = "Desactivar por 3 min";
    btn.className = "btn disable";
    countdown.style.display = "none";
    clearInterval(countdownInterval);
  }
}

function startCountdown(disabledUntil) {
  clearInterval(countdownInterval);

  function tick() {
    const remaining = disabledUntil - Date.now();
    if (remaining <= 0) {
      chrome.storage.local.remove("disabledUntil");
      updateUI(null);
      return;
    }
    const mins = Math.floor(remaining / 60000);
    const secs = Math.floor((remaining % 60000) / 1000);
    countdown.textContent = `${mins}:${secs.toString().padStart(2, "0")}`;
  }

  tick();
  countdownInterval = setInterval(tick, 1000);
}

btn.addEventListener("click", () => {
  chrome.storage.local.get("disabledUntil", (data) => {
    const isDisabled = data.disabledUntil && data.disabledUntil > Date.now();

    if (isDisabled) {
      chrome.storage.local.remove("disabledUntil");
      updateUI(null);
    } else {
      const disabledUntil = Date.now() + DISABLE_DURATION;
      chrome.storage.local.set({ disabledUntil });
      updateUI(disabledUntil);
    }
  });
});

chrome.storage.local.get("disabledUntil", (data) => {
  updateUI(data.disabledUntil);
});
