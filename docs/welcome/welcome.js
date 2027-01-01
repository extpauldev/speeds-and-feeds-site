(() => {
  const valid = value => typeof value === "string" && /^[a-p]{32}$/.test(value);
  const key = "speeds-and-feeds:extension";
  const root = document.documentElement;
  // Keep the extension that opened this tab, even if a different edition
  // is installed later. A direct visit uses the last successful pairing.
  const fragment = /^#extension=([a-p]{32})$/.exec(location.hash);
  let cached, tab;
  try { cached = localStorage.getItem(key); } catch {}
  try { tab = history.state?.[key]; } catch {}
  const id = fragment?.[1] || (valid(tab) ? tab : valid(cached) ? cached : null);
  if (location.hash.startsWith("#extension=")) {
    try {
      history.replaceState({ ...history.state, ...(id ? { [key]: id } : {}) }, "",
        location.pathname + location.search);
    } catch {}
  }
  const refreshLanguage = window.setupLanguage?.(id);
  let timer, busy = false, paired = false, graceUntil = null;
  function schedule(delay) {
    clearTimeout(timer);
    if (!document.hidden) timer = setTimeout(check, delay);
  }
  function check() {
    if (busy) return;
    clearTimeout(timer);
    if (!id || typeof globalThis.chrome?.runtime?.sendMessage !== "function") {
      root.dataset.pin = "unknown";
      return;
    }
    busy = true;
    let finished = false;
    const timeout = setTimeout(() => finish(), 1500);
    function finish(response) {
      if (finished) return;
      finished = true;
      busy = false;
      clearTimeout(timeout);
      if (typeof response?.isOnToolbar !== "boolean") {
        root.dataset.pin = "unknown";
        return;
      }
      // A second window can change the language without a focus transition.
      if (paired) refreshLanguage?.();
      if (!paired) {
        paired = true;
        if (fragment) {
          try { localStorage.setItem(key, id); } catch {}
        }
        try { history.replaceState({ ...history.state, [key]: id }, ""); } catch {}
      }
      // A late browser auto-pin must not flash instructions to pin again.
      if (!response.isOnToolbar && !root.dataset.pin) {
        if (graceUntil === null) graceUntil = Date.now() + 1000;
        if (Date.now() < graceUntil) {
          schedule(graceUntil - Date.now());
          return;
        }
      }
      root.dataset.pin = response.isOnToolbar ? "pinned" : "unpinned";
      schedule(3000);
    }
    try {
      chrome.runtime.sendMessage(id, "speeds-and-feeds:toolbar:v1", response => {
        const error = chrome.runtime.lastError;
        finish(error ? undefined : response);
      });
    } catch { finish(); }
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearTimeout(timer);
    else check();
  });
  window.addEventListener("focus", () => { if (!document.hidden) check(); });
  check();
})();
