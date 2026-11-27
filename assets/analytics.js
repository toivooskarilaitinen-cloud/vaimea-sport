(() => {
  "use strict";

  const send = (name, data = {}) => {
    if (!window.umami || typeof window.umami.track !== "function") return;
    try {
      window.umami.track(name, data);
    } catch (_) {
      // Analytiikka ei saa koskaan vaikuttaa lukukokemukseen.
    }
  };

  const article = document.querySelector("[data-article]");
  const articleBody = document.querySelector("[data-article-body]");

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    const url = new URL(link.href, window.location.href);

    if (link.closest("[data-post-navigation]")) {
      send("continue-reading", {
        direction: link.classList.contains("post-navigation__next") ? "next" : "previous"
      });
      return;
    }

    if (url.origin !== window.location.origin && ["http:", "https:"].includes(url.protocol)) {
      send("outbound-link", { host: url.hostname });
    }
  });

  if (!article || !articleBody) return;

  const title = article.dataset.articleTitle || document.title;
  const depthMilestones = [25, 50, 75, 90, 100];
  const timeMilestones = [30, 60, 120, 300, 600];
  const reachedDepths = new Set();
  const reachedTimes = new Set();
  let deepest = 0;
  let activeSeconds = 0;
  let lastActivity = performance.now();
  let engagedSent = false;

  const noteActivity = () => {
    lastActivity = performance.now();
  };

  ["scroll", "pointerdown", "touchstart", "keydown"].forEach((name) => {
    window.addEventListener(name, noteActivity, { passive: true });
  });

  const readingDepth = () => {
    const rect = articleBody.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const height = Math.max(articleBody.scrollHeight, 1);
    const readEdge = window.scrollY + window.innerHeight;
    return Math.max(0, Math.min(100, Math.round(((readEdge - top) / height) * 100)));
  };

  const maybeSendEngaged = () => {
    if (!engagedSent && deepest >= 50 && activeSeconds >= 60) {
      engagedSent = true;
      send("engaged-read", { title });
    }
  };

  const checkDepth = () => {
    deepest = Math.max(deepest, readingDepth());
    depthMilestones.forEach((milestone) => {
      if (deepest >= milestone && !reachedDepths.has(milestone)) {
        reachedDepths.add(milestone);
        send("reading-depth", { percent: milestone, title });
        if (milestone === 100) send("article-complete", { title });
      }
    });
    maybeSendEngaged();
  };

  let scrollFrame = null;
  window.addEventListener("scroll", () => {
    if (scrollFrame !== null) return;
    scrollFrame = window.requestAnimationFrame(() => {
      scrollFrame = null;
      checkDepth();
    });
  }, { passive: true });

  window.addEventListener("resize", checkDepth, { passive: true });

  window.setInterval(() => {
    const visible = document.visibilityState === "visible";
    const recentlyActive = performance.now() - lastActivity < 90000;
    if (!visible || !recentlyActive) return;

    activeSeconds += 1;
    timeMilestones.forEach((milestone) => {
      if (activeSeconds >= milestone && !reachedTimes.has(milestone)) {
        reachedTimes.add(milestone);
        send("active-reading-time", { seconds: milestone, title });
        if (milestone === 300) send("deep-read", { title });
      }
    });
    maybeSendEngaged();
  }, 1000);

  checkDepth();
})();
