(() => {
  const root = document.documentElement;
  const welcome = document.querySelector(".welcome");
  const pin = document.querySelector("#pin-step .screenshot");
  const open = document.querySelector("#open-step .screenshot");
  const ratio = 1720 / 1100;
  let queued = false;

  function measure() {
    queued = false;
    const pinned = root.dataset.pin === "pinned";
    const viewport = window.visualViewport?.height || window.innerHeight;
    const widthLimit = (open.parentElement.clientWidth - 2) / ratio + 2;

    function budget() {
      const image = open.getBoundingClientRect();
      // Remove the first picture's current height, leaving the actual wrapped
      // heading, both captions, hint and gaps. Reserve 22% of picture two.
      const fixed = image.top + window.scrollY - (pinned ? 0 : pin.getBoundingClientRect().height);
      const edge = parseFloat(getComputedStyle(welcome).paddingBottom);
      return Math.min(widthLimit, (viewport - edge - fixed) / (pinned ? 1 : 1.22));
    }

    delete welcome.dataset.fit;
    let height = budget();
    if (height < Math.min(140, widthLimit * .65)) {
      welcome.dataset.fit = "compact";
      height = budget();
      if (height < Math.min(100, widthLimit * .5)) {
        welcome.dataset.fit = "tight";
        height = budget();
      }
    }
    // Width includes a one-pixel border on each side; leave two pixels for
    // those borders and subpixel rounding at any device scale.
    const value = `${Math.max(1, Math.floor(height - 2))}px`;
    if (welcome.style.getPropertyValue("--image-height") !== value) {
      welcome.style.setProperty("--image-height", value);
    }
  }

  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(measure);
  }

  new ResizeObserver(schedule).observe(welcome);
  new MutationObserver(schedule).observe(welcome, { childList: true, characterData: true, subtree: true });
  new MutationObserver(schedule).observe(root, { attributes: true, attributeFilter: ["lang", "dir", "data-pin"] });
  window.addEventListener("resize", schedule);
  window.visualViewport?.addEventListener("resize", schedule);
  document.fonts?.ready.then(schedule);
  document.fonts?.addEventListener("loadingdone", schedule);
  measure();
})();
