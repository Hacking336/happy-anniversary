/* ==========================================================================
   Our Forever — Anniversary Website
   Vanilla JavaScript only. No libraries, no build step.

   QUICK PERSONALIZATION
   1. Change the PIN and its hint in CONFIG below.
   2. Change `togetherSince` to your anniversary date (YYYY-MM-DD).
   3. Replace the `src` of each photo in CONFIG.memories with your own image:
        src: "images/our-first-date.jpg"
      `ratio` controls the crop shape in the gallery, for example "4 / 5",
      "4 / 3" or "3 / 4". `position` (optional) sets object-position such as
      "center 30%".
   4. Edit the letter, story chapters and wishes directly in index.html and
      the WISHES list below.
   ========================================================================== */
(() => {
  "use strict";

  /* ========================================================================
     1. Personal settings
     ======================================================================== */
  const photo = (id) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=82`;

  const CONFIG = {
    // Four digits. Also update pinHint so your loved one can unlock the gift.
    pin: "1225",
    pinHint: "12 · 25",

    // Used for the "days of us" counter on the anniversary page.
    togetherSince: "2021-02-14",

    // Our memories: photos from the memories/ folder.
    memories: [
      {
        src: "memories/003d6e95-47a8-415d-adbc-65820c48f61c.jpg",
        alt: "A memory from our story — A special moment",
        caption: "You still give me butterflies.",
        date: "A special moment",
        ratio: "3 / 4",
      },
      {
        src: "memories/IMG_20240513_150447.jpg",
        alt: "A memory from our story — 13 May 2024",
        caption: "Every sunset feels warmer with you.",
        date: "13 May 2024",
        ratio: "659 / 878",
      },
      {
        src: "memories/IMG_20240529_195538.jpg",
        alt: "A memory from our story — 29 May 2024",
        caption: "One wrong turn, zero regrets.",
        date: "29 May 2024",
        ratio: "659 / 878",
      },
      {
        src: "memories/IMG_20241201_114145.jpg",
        alt: "A memory from our story — 1 Dec 2024",
        caption: "My favorite sound is your laugh.",
        date: "1 Dec 2024",
        ratio: "301 / 226",
      },
      {
        src: "memories/IMG_20241215_152301.jpg",
        alt: "A memory from our story — 15 Dec 2024",
        caption: "A promise I'd make a thousand times.",
        date: "15 Dec 2024",
        ratio: "659 / 878",
      },
      {
        src: "memories/IMG_20241215_155249.jpg",
        alt: "A memory from our story — 15 Dec 2024",
        caption: "Even my heart sees you everywhere.",
        date: "15 Dec 2024",
        ratio: "661 / 878",
      },
      {
        src: "memories/IMG_20241215_160612.jpg",
        alt: "A memory from our story — 15 Dec 2024",
        caption: "To us — and every year after.",
        date: "15 Dec 2024",
        ratio: "661 / 878",
      },
      {
        src: "memories/IMG_20250325_174744.jpg",
        alt: "A memory from our story — 25 Mar 2025",
        caption: "You still give me butterflies.",
        date: "25 Mar 2025",
        ratio: "659 / 878",
      },
      {
        src: "memories/IMG_20250325_175723.jpg",
        alt: "A memory from our story — 25 Mar 2025",
        caption: "Every sunset feels warmer with you.",
        date: "25 Mar 2025",
        ratio: "584 / 439",
      },
      {
        src: "memories/IMG_20250325_181313.jpg",
        alt: "A memory from our story — 25 Mar 2025",
        caption: "One wrong turn, zero regrets.",
        date: "25 Mar 2025",
        ratio: "584 / 439",
      },
      {
        src: "memories/IMG_20250328_161836.jpg",
        alt: "A memory from our story — 28 Mar 2025",
        caption: "My favorite sound is your laugh.",
        date: "28 Mar 2025",
        ratio: "584 / 439",
      },
      {
        src: "memories/IMG_20250413_085541.jpg",
        alt: "A memory from our story — 13 Apr 2025",
        caption: "A promise I'd make a thousand times.",
        date: "13 Apr 2025",
        ratio: "661 / 878",
      },
      {
        src: "memories/IMG_20250415_163245.jpg",
        alt: "A memory from our story — 15 Apr 2025",
        caption: "Even my heart sees you everywhere.",
        date: "15 Apr 2025",
        ratio: "661 / 878",
      },
      {
        src: "memories/IMG_20250418_152215.jpg",
        alt: "A memory from our story — 18 Apr 2025",
        caption: "To us — and every year after.",
        date: "18 Apr 2025",
        ratio: "584 / 439",
      },
      {
        src: "memories/IMG_20250421_183445.jpg",
        alt: "A memory from our story — 21 Apr 2025",
        caption: "You still give me butterflies.",
        date: "21 Apr 2025",
        ratio: "659 / 878",
      },
      {
        src: "memories/IMG_20250425_143146.jpg",
        alt: "A memory from our story — 25 Apr 2025",
        caption: "Every sunset feels warmer with you.",
        date: "25 Apr 2025",
        ratio: "205 / 154",
      },
      {
        src: "memories/IMG_20250514_203459.jpg",
        alt: "A memory from our story — 14 May 2025",
        caption: "One wrong turn, zero regrets.",
        date: "14 May 2025",
        ratio: "205 / 154",
      },
      {
        src: "memories/IMG_20250523_202703.jpg",
        alt: "A memory from our story — 23 May 2025",
        caption: "My favorite sound is your laugh.",
        date: "23 May 2025",
        ratio: "4 / 3",
      },
      {
        src: "memories/IMG_20250531_160924.jpg",
        alt: "A memory from our story — 31 May 2025",
        caption: "A promise I'd make a thousand times.",
        date: "31 May 2025",
        ratio: "154 / 205",
      },
      {
        src: "memories/IMG_20250614_085711.jpg",
        alt: "A memory from our story — 14 Jun 2025",
        caption: "Even my heart sees you everywhere.",
        date: "14 Jun 2025",
        ratio: "3 / 4",
      },
      {
        src: "memories/Screenshot%202026-12-17%20193719.png",
        alt: "A memory from our story — 17 Dec 2026",
        caption: "To us — and every year after.",
        date: "17 Dec 2026",
        ratio: "175 / 97",
      },
    ],
  };

  // A new wish appears each time the button is pressed.
  const WISHES = [
    "A lifetime of ordinary days with you — slow mornings, long walks, and laughter that fills every room.",
    "That you always feel as loved as you make me feel, on your brightest days and your heaviest ones.",
    "A hundred more anniversaries, and a thousand more reasons to fall in love with you.",
  ];

  const PAGES = ["letter", "story", "anniversary", "memories"];
  const PIN_LENGTH = 4;
  const VALID_PIN = /^\d{4}$/.test(String(CONFIG.pin)) ? String(CONFIG.pin) : "1225";
  const memoryMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ========================================================================
     2. Small helpers
     ======================================================================== */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const rand = (min, max) => Math.random() * (max - min) + min;
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  function debounce(fn, delay) {
    let timer = null;
    return (...args) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => fn(...args), delay);
    };
  }

  /* ========================================================================
     3. Application state and element references
     ======================================================================== */
  const state = {
    unlocked: false,
    pin: "",
    lockBusy: false,
    page: "",
    transitioning: false,
    wishIndex: 0,
    lightboxIndex: 0,
    lightboxCloseTimer: null,
    lastFocused: null,
  };

  let els = {};
  let fx = null;
  let music = null;
  let revealObserver = null;

  /* ========================================================================
     4. Floating hearts and sparkle canvas
     ======================================================================== */
  function initFloatingHearts() {
    const layer = els.floatingHearts;
    if (!layer) return;

    const colors = ["#f2a7bf", "#eb8daa", "#f7c0d0", "#e07a9b", "#fff5f8", "#e9b7c6"];

    const renderHearts = () => {
      layer.innerHTML = "";
      if (memoryMotion.matches) return;

      const count = window.innerWidth < 600 ? 9 : window.innerWidth < 1000 ? 13 : 17;
      const fragment = document.createDocumentFragment();

      for (let i = 0; i < count; i += 1) {
        const heart = document.createElement("span");
        heart.className = "float-heart";
        heart.setAttribute("aria-hidden", "true");
        heart.style.setProperty("--x", `${rand(1, 96).toFixed(1)}%`);
        heart.style.setProperty("--size", `${rand(11, 28).toFixed(1)}px`);
        heart.style.setProperty("--dur", `${rand(19, 36).toFixed(1)}s`);
        heart.style.setProperty("--delay", `-${rand(0, 36).toFixed(1)}s`);
        heart.style.setProperty("--sway", `${rand(-90, 90).toFixed(0)}px`);
        heart.style.setProperty("--o", rand(0.2, 0.55).toFixed(2));
        heart.style.setProperty("--rot", `${rand(-28, 28).toFixed(0)}deg`);
        heart.style.setProperty("--heart-color", pick(colors));
        heart.innerHTML =
          '<svg viewBox="0 0 32 29.6" aria-hidden="true"><path d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z"/></svg>';
        fragment.appendChild(heart);
      }

      layer.appendChild(fragment);
    };

    renderHearts();
    window.addEventListener("resize", debounce(renderHearts, 400));

    if (typeof memoryMotion.addEventListener === "function") {
      memoryMotion.addEventListener("change", renderHearts);
    }
  }

  function initSparkleCanvas() {
    const canvas = els.fxCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let sparkles = [];
    let particles = [];
    let rafId = null;
    let lastTime = performance.now();

    const canAnimate = () => !memoryMotion.matches;
    const TAU = Math.PI * 2;

    function seedSparkles() {
      const count = width < 600 ? 14 : width < 1000 ? 20 : 28;
      sparkles = Array.from({ length: count }, () => ({
        x: rand(0, width),
        y: rand(0, height),
        size: rand(1.3, 3.4),
        alpha: rand(0.2, 0.55),
        speed: rand(0.6, 1.6),
        phase: rand(0, TAU),
        drift: rand(6, 16),
        rise: rand(4, 12),
        color: pick(["#ffffff", "#ffe3ec", "#fff1cf", "#ffd0de"]),
      }));
    }

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedSparkles();
    }

    function drawHeart(x, y, size, color, rotation, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.scale(size / 24, size / 24);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, 8);
      ctx.bezierCurveTo(-14, -3, -12, -16, 0, -8);
      ctx.bezierCurveTo(12, -16, 14, -3, 0, 8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawSparkle(x, y, size, color, alpha, rotation) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const radius = i % 2 === 0 ? size : size * 0.28;
        const angle = (i * Math.PI) / 4;
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function render(now) {
      const dt = Math.min(2.4, Math.max(0.2, (now - lastTime) / 16.667));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Quiet twinkles in the background.
      const seconds = now / 1000;
      for (let i = 0; i < sparkles.length; i += 1) {
        const s = sparkles[i];
        const wave = 0.5 + 0.5 * Math.sin(seconds * s.speed + s.phase);
        const x = s.x + Math.sin(seconds * 0.22 + s.phase) * s.drift;
        const y = s.y + Math.cos(seconds * 0.18 + s.phase) * s.rise;
        drawSparkle(x, y, s.size * (0.7 + wave * 0.55), s.color, s.alpha * (0.25 + wave * 0.75), seconds * 0.25 + s.phase);
      }

      if (particles.length === 0) return;

      ctx.shadowBlur = 8;
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += dt;

        if (p.life >= p.maxLife || p.y > height + 80 || p.x < -100 || p.x > width + 100) {
          particles.splice(i, 1);
          continue;
        }

        p.vx += Math.sin(p.life * p.sway + p.phase) * 0.035 * dt;
        p.vy += p.g * dt;
        p.vx *= Math.pow(p.drag, dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;

        const ratio = p.life / p.maxLife;
        const alpha = Math.min(1, p.life / 7) * (ratio > 0.7 ? (1 - ratio) / 0.3 : 1);
        ctx.shadowColor = p.color;

        if (p.type === "heart") {
          drawHeart(p.x, p.y, p.size, p.color, p.rot + Math.sin(p.life * 0.08 + p.phase) * 0.22, alpha);
        } else {
          drawSparkle(p.x, p.y, p.size, p.color, alpha, p.rot);
        }
      }
      ctx.shadowBlur = 0;
    }

    function loop(now) {
      render(now);
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (rafId || !canAnimate()) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(loop);
    }

    function stop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function burst(x, y, options = {}) {
      if (!canAnimate()) return;

      const {
        count = 32,
        hearts = Math.round(count * 0.38),
        spread = 1,
        power = 1,
      } = options;
      const palette = ["#c94f77", "#ee8da9", "#f7b6ca", "#ffd9e4", "#e7b266", "#ffffff", "#b23e65"];
      const screenScale = window.innerWidth < 600 ? 0.76 : 1;
      const safeSpread = Math.min(spread, 1.3);

      for (let i = 0; i < count; i += 1) {
        const isHeart = i < hearts;
        const angle = -Math.PI / 2 + rand(-1.28, 1.28) * safeSpread;
        const speed = rand(3.4, 9.2) * power * spread * (isHeart ? 0.9 : 1.15) * screenScale;

        particles.push({
          type: isHeart ? "heart" : "sparkle",
          x: x + rand(-8, 8),
          y: y + rand(-8, 8),
          vx: Math.cos(angle) * speed + rand(-0.8, 0.8),
          vy: Math.sin(angle) * speed + rand(-1.8, 0.2),
          g: isHeart ? 0.11 : 0.055,
          drag: 0.984,
          rot: rand(0, TAU),
          vr: rand(-0.12, 0.12),
          size: isHeart ? rand(9, 19) : rand(4, 10),
          color: pick(palette),
          life: 0,
          maxLife: rand(85, 150),
          sway: rand(0.02, 0.07),
          phase: rand(0, TAU),
        });
      }

      if (particles.length > 240) {
        particles.splice(0, particles.length - 240);
      }
      start();
    }

    function handleMotionChange() {
      if (canAnimate()) {
        resizeCanvas();
        start();
      } else {
        stop();
        particles = [];
        ctx.clearRect(0, 0, width, height);
      }
    }

    resizeCanvas();
    start();

    window.addEventListener("resize", debounce(resizeCanvas, 160));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else start();
    });

    if (typeof memoryMotion.addEventListener === "function") {
      memoryMotion.addEventListener("change", handleMotionChange);
    }

    fx = { burst, start, stop };
  }

  /* ========================================================================
     5. Reveal-on-scroll animations
     ======================================================================== */
  function observeReveals(root = document) {
    const items = $$(".reveal:not(.is-visible)", root);
    if (!items.length) return;

    if (!revealObserver) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    items.forEach((item) => revealObserver.observe(item));
  }

  function initReveals() {
    if (!("IntersectionObserver" in window)) {
      observeReveals(document);
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    observeReveals(document);
  }

  /* ========================================================================
     6. Page navigation
     ======================================================================== */
  function getPageFromHash() {
    const hash = window.location.hash.replace("#", "").trim().toLowerCase();
    return PAGES.includes(hash) ? hash : "letter";
  }

  function updateNav(page) {
    $$(".nav-pill").forEach((button) => {
      const isActive = button.dataset.target === page;
      button.classList.toggle("is-active", isActive);
      if (isActive) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
  }

  function setHash(page) {
    try {
      window.history.replaceState(null, "", `#${page}`);
    } catch (error) {
      // Some browsers restrict history updates on file:// URLs. A plain hash works everywhere.
      if (window.location.hash !== `#${page}`) window.location.hash = page;
    }
  }

  function navigateTo(page, options = {}) {
    if (!PAGES.includes(page)) return;
    const { initial = false } = options;

    if (!initial && (state.transitioning || page === state.page)) return;

    const target = document.getElementById(`page-${page}`);
    const current = state.page ? document.getElementById(`page-${state.page}`) : null;
    if (!target) return;

    state.transitioning = true;

    const showTarget = () => {
      target.hidden = false;
      target.classList.remove("is-leaving");

      // Restart the page entrance animation on every visit.
      void target.offsetWidth;
      target.classList.add("is-active");

      state.page = page;
      state.transitioning = false;

      updateNav(page);
      setHash(page);
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      refreshLetterScrollHint();
      observeReveals(target);
      target.focus({ preventScroll: true });

      if (fx && !memoryMotion.matches) {
        fx.burst(window.innerWidth / 2, Math.max(110, window.innerHeight * 0.28), {
          count: 14,
          hearts: 5,
          spread: 1.05,
          power: 0.78,
        });
      }
    };

    if (!initial && current) {
      const outMs = memoryMotion.matches ? 0 : 300;
      current.classList.remove("is-active");
      current.classList.add("is-leaving");

      window.setTimeout(() => {
        current.hidden = true;
        current.classList.remove("is-leaving");
        showTarget();
      }, outMs);
    } else {
      showTarget();
    }
  }

  function initNavigation() {
    $$("[data-goto]").forEach((button) => {
      button.addEventListener("click", () => navigateTo(button.dataset.goto));
    });

    $$(".nav-pill").forEach((button) => {
      button.addEventListener("click", () => navigateTo(button.dataset.target));
    });

    window.addEventListener("hashchange", () => {
      if (!state.unlocked || state.transitioning) return;
      const page = getPageFromHash();
      if (page !== state.page) navigateTo(page);
    });
  }

  /* ========================================================================
     7. Password screen
     ======================================================================== */
  function initPin() {
    const dots = $$(".pin-dot", els.pinDots);
    const enterButton = $('[data-key="enter"]', els.keypad);
    const hintNode = $("[data-pin-hint]");

    if (hintNode) hintNode.textContent = CONFIG.pinHint;

    const updateDots = () => {
      dots.forEach((dot, index) => dot.classList.toggle("is-filled", index < state.pin.length));
      if (enterButton) enterButton.classList.toggle("is-ready", state.pin.length === PIN_LENGTH);
    };

    const resetErrorVisuals = () => {
      els.pinDots.classList.remove("is-error");
      els.lockCard.classList.remove("is-shaking");
      els.pinStatus.classList.remove("is-error", "is-success");
      if (!state.lockBusy) els.pinStatus.textContent = "";
    };

    const showError = (message) => {
      els.pinStatus.textContent = message;
      els.pinStatus.classList.remove("is-success");
      els.pinStatus.classList.add("is-error");

      // Restart both CSS animations from the beginning.
      els.pinDots.classList.remove("is-error");
      els.lockCard.classList.remove("is-shaking");
      void els.pinDots.offsetWidth;
      els.pinDots.classList.add("is-error");
      els.lockCard.classList.add("is-shaking");
    };

    const submitPin = () => {
      if (state.pin.length < PIN_LENGTH) {
        showError("Four little digits, my love. You're almost there.");
        return;
      }

      if (state.pin === VALID_PIN) {
        unlockExperience(resetErrorVisuals);
        return;
      }

      // Wrong PIN: a cute error, a gentle shake, then a clean slate.
      state.lockBusy = true;
      showError("Oops — that's not our little number. Try again, sweetheart.");

      const waitMs = memoryMotion.matches ? 40 : 640;
      window.setTimeout(() => {
        if (state.unlocked) return;
        state.pin = "";
        state.lockBusy = false;
        updateDots();
        els.pinDots.classList.remove("is-error");
        els.lockCard.classList.remove("is-shaking");
      }, waitMs);
    };

    const handleKey = (key) => {
      if (state.unlocked || state.lockBusy) return;

      if (key === "backspace") {
        if (!state.pin.length) return;
        resetErrorVisuals();
        state.pin = state.pin.slice(0, -1);
        els.pinStatus.textContent = "";
        updateDots();
        return;
      }

      if (key === "clear") {
        resetErrorVisuals();
        state.pin = "";
        els.pinStatus.textContent = "";
        updateDots();
        return;
      }

      if (/^\d$/.test(key)) {
        resetErrorVisuals();
        els.pinStatus.textContent = "";
        if (state.pin.length < PIN_LENGTH) state.pin += key;
        updateDots();
        return;
      }

      if (key === "enter") submitPin();
    };

    els.keypad.addEventListener("click", (event) => {
      const button = event.target.closest("[data-key]");
      if (!button) return;
      handleKey(button.dataset.key);
    });

    // Physical keyboard support while the lock screen is visible.
    document.addEventListener("keydown", (event) => {
      if (state.unlocked || els.lockScreen.hidden) return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;

      if (event.key === "Enter") {
        event.preventDefault();
        handleKey("enter");
      } else if (event.key === "Backspace" || event.key === "Delete") {
        event.preventDefault();
        handleKey("backspace");
      } else if (/^\d$/.test(event.key)) {
        event.preventDefault();
        handleKey(event.key);
      } else if (event.key === "Escape") {
        handleKey("clear");
      }
    });

    updateDots();
  }

  function unlockExperience(resetErrorVisuals) {
    state.lockBusy = true;
    resetErrorVisuals();

    els.pinStatus.textContent = "It's you. Always you.";
    els.pinStatus.classList.add("is-success");
    els.pinDots.classList.add("is-correct");
    els.heartLock.classList.add("is-open");
    const enterButton = $('[data-key="enter"]', els.keypad);
    if (enterButton) enterButton.classList.remove("is-ready");

    if (fx) {
      const rect = els.heartLock.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      fx.burst(cx, cy, { count: 56, hearts: 25, spread: 1.0, power: 1.05 });
      window.setTimeout(() => {
        fx.burst(rect.left + rect.width * 0.72, rect.top + rect.height * 0.25, {
          count: 22,
          hearts: 8,
          spread: 0.82,
          power: 0.85,
        });
      }, 170);
    }

    const fast = memoryMotion.matches;

    window.setTimeout(() => {
      els.lockScreen.classList.add("is-leaving");

      window.setTimeout(() => {
        state.unlocked = true;
        state.lockBusy = false;
        els.lockScreen.hidden = true;
        els.app.hidden = false;
        els.body.classList.remove("is-locked");
        els.body.classList.add("is-unlocked");

        navigateTo(getPageFromHash(), { initial: true });
      }, fast ? 20 : 650);
    }, fast ? 40 : 900);
  }

  /* ========================================================================
     8. Letter scroll hint
     ======================================================================== */
  function refreshLetterScrollHint() {
    const scroller = els.letterScroll;
    const hint = els.letterScrollHint;
    const hintText = els.letterScrollHintText;
    if (!scroller || !hint || !hintText) return;

    // Sizes are only reliable while the letter page is on screen.
    if (els.pageLetter.hidden && state.page !== "letter") return;

    const isScrollable = scroller.scrollHeight > scroller.clientHeight + 6;
    scroller.classList.toggle("is-scrollable", isScrollable);
    hint.hidden = !isScrollable;

    if (!isScrollable) {
      scroller.classList.add("at-end");
      return;
    }

    const atEnd = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 14;
    scroller.classList.toggle("at-end", atEnd);
    hint.classList.toggle("is-done", atEnd);

    const wantedText = atEnd ? "You read every word — all my love is yours" : "Scroll gently to read every word";
    if (hintText.textContent !== wantedText) {
      hintText.textContent = wantedText;
      const use = hint.querySelector("use");
      if (use) use.setAttribute("href", atEnd ? "#icon-heart-solid" : "#icon-arrow-down");
    }
  }

  function initLetterScroll() {
    if (!els.letterScroll) return;
    els.letterScroll.addEventListener("scroll", refreshLetterScrollHint, { passive: true });
    window.addEventListener("resize", debounce(refreshLetterScrollHint, 160));
  }

  /* ========================================================================
     9. Together counter and wish button
     ======================================================================== */
  function initDaysCounter() {
    const node = document.getElementById("daysTogether");
    if (!node) return;

    const start = new Date(`${CONFIG.togetherSince}T00:00:00Z`);
    if (Number.isNaN(start.getTime())) {
      node.textContent = "0";
      return;
    }

    const days = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
    node.textContent = new Intl.NumberFormat("en-US").format(days);
  }

  function initWish() {
    const button = document.getElementById("wishBtn");
    const label = document.getElementById("wishBtnLabel");
    const reveal = document.getElementById("wishReveal");
    const text = document.getElementById("wishText");
    const card = reveal ? $(".wish-card", reveal) : null;
    if (!button || !label || !reveal || !text || !card) return;

    button.addEventListener("click", () => {
      const wish = WISHES[state.wishIndex % WISHES.length];
      state.wishIndex += 1;

      text.textContent = wish;
      label.textContent = "Make another wish";
      reveal.classList.add("is-open");

      card.classList.remove("is-popping");
      void card.offsetWidth;
      card.classList.add("is-popping");

      if (fx) {
        const rect = button.getBoundingClientRect();
        fx.burst(rect.left + rect.width / 2, rect.top + rect.height * 0.42, {
          count: 58,
          hearts: 22,
          spread: 1.12,
          power: 1.08,
        });
      }
    });
  }

  /* ========================================================================
     10. Photo gallery
     ======================================================================== */
  function buildGallery() {
    const gallery = els.gallery;
    const template = els.memoryTemplate;
    if (!gallery || !template) return;

    const fragment = document.createDocumentFragment();

    CONFIG.memories.forEach((memory, index) => {
      const card = template.content.firstElementChild.cloneNode(true);
      const media = $(".memory-card__media", card);
      const image = $(".memory-card__img", card);

      card.dataset.index = String(index);
      card.style.setProperty("--ratio", memory.ratio || "4 / 5");
      card.style.setProperty("--delay", `${Math.min(index * 80, 480)}ms`);
      card.setAttribute(
        "aria-label",
        `Open photo ${index + 1} of ${CONFIG.memories.length}: ${memory.caption}`
      );

      // The listener goes on before src so broken images show a pretty fallback.
      image.addEventListener("error", () => media.classList.add("is-broken"), { once: true });
      image.src = memory.src;
      image.alt = memory.alt || memory.caption;
      if (memory.position) image.style.objectPosition = memory.position;

      $(".memory-card__caption", card).textContent = memory.caption;
      $(".memory-card__date", card).textContent = memory.date || "";

      fragment.appendChild(card);
    });

    gallery.replaceChildren(fragment);
  }

  /* ========================================================================
     11. Photo lightbox
     ======================================================================== */
  function initLightbox() {
    const {
      lightbox,
      lightboxStage,
      lightboxImage,
      lightboxCounter,
      lightboxTitle,
      lightboxPrev,
      lightboxNext,
      lightboxClose,
    } = els;

    if (!lightbox || !lightboxStage || !lightboxImage) return;

    const items = CONFIG.memories;
    const total = items.length;

    const renderSlide = () => {
      if (!total) return;
      const item = items[state.lightboxIndex];

      lightboxStage.classList.remove("is-broken");
      lightboxImage.style.objectPosition = item.position || "center";
      lightboxImage.alt = item.alt || item.caption;
      lightboxCounter.textContent = `${state.lightboxIndex + 1} / ${total}`;
      lightboxTitle.textContent = item.caption;
      lightboxImage.src = item.src;

      // Catch a cached image that already failed before the error listener runs.
      if (lightboxImage.complete && lightboxImage.naturalWidth === 0) {
        lightboxStage.classList.add("is-broken");
      }
    };

    const animateIn = (direction) => {
      if (typeof lightboxStage.animate !== "function" || memoryMotion.matches) return;
      lightboxStage.animate(
        [
          { opacity: 0.35, transform: `translateX(${direction * 16}px) scale(0.985)` },
          { opacity: 1, transform: "translateX(0) scale(1)" },
        ],
        { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    };

    const step = (direction) => {
      if (!total || lightbox.hidden) return;
      state.lightboxIndex = (state.lightboxIndex + direction + total) % total;
      renderSlide();
      animateIn(direction);
    };

    const open = (index, trigger) => {
      if (!total) return;
      state.lightboxIndex = ((index % total) + total) % total;
      state.lastFocused = trigger || document.activeElement;

      window.clearTimeout(state.lightboxCloseTimer);
      renderSlide();

      lightbox.hidden = false;
      els.body.classList.add("is-lightbox-open");
      void lightbox.offsetWidth;
      lightbox.classList.add("is-open");
      lightboxClose.focus({ preventScroll: true });
    };

    const close = () => {
      if (lightbox.hidden) return;

      lightbox.classList.remove("is-open");
      els.body.classList.remove("is-lightbox-open");

      const waitMs = memoryMotion.matches ? 0 : 330;
      window.clearTimeout(state.lightboxCloseTimer);
      state.lightboxCloseTimer = window.setTimeout(() => {
        lightbox.hidden = true;
      }, waitMs);

      if (state.lastFocused && document.contains(state.lastFocused)) {
        state.lastFocused.focus({ preventScroll: true });
      }
    };

    const trapFocus = (event) => {
      const focusable = [lightboxClose, lightboxPrev, lightboxNext];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    els.gallery.addEventListener("click", (event) => {
      const card = event.target.closest(".memory-card");
      if (!card) return;
      open(Number(card.dataset.index), card);
    });

    $$("[data-lightbox-close]", lightbox).forEach((button) => {
      button.addEventListener("click", close);
    });

    lightboxPrev.addEventListener("click", () => step(-1));
    lightboxNext.addEventListener("click", () => step(1));

    lightboxImage.addEventListener("error", () => lightboxStage.classList.add("is-broken"));

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;

      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      } else if (event.key === "Tab") {
        trapFocus(event);
      }
    });

    // Swipe left or right on touch screens to move between photos.
    let touchStartX = null;
    let touchStartY = null;

    lightboxStage.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches.length !== 1) return;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
      },
      { passive: true }
    );

    lightboxStage.addEventListener(
      "touchend",
      (event) => {
        if (touchStartX === null) return;
        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - touchStartX;
        const deltaY = touch.clientY - touchStartY;
        touchStartX = null;
        touchStartY = null;

        if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
          step(deltaX < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    // Clicking the empty dark area around the photo also closes the preview.
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) close();
    });
  }

  /* ========================================================================
     12. Background music (Web Audio, starts on open or first tap/key press)
     ======================================================================== */
  const MUSIC_CHORDS = {
    Dmaj7: { bass: 38, pad: [50, 57, 61, 66], arp: [62, 66, 69, 73, 74, 78] },
    Bm7: { bass: 35, pad: [47, 54, 57, 62], arp: [59, 62, 66, 69, 71, 74] },
    Gmaj7: { bass: 43, pad: [50, 55, 59, 62], arp: [67, 71, 74, 78, 79, 83] },
    A7sus4: { bass: 45, pad: [45, 52, 57, 62], arp: [57, 62, 64, 69, 71, 74] },
    A7: { bass: 45, pad: [45, 52, 55, 61], arp: [57, 61, 64, 67, 69, 73] },
  };

  const MUSIC_PATTERN_A = [0, null, 2, 3, null, 4, 2, 1];
  const MUSIC_PATTERN_B = [0, 1, 2, null, 4, 3, 2, null];

  const MUSIC_PROGRESSION = [
    { chord: "Dmaj7", pattern: MUSIC_PATTERN_A },
    { chord: "Dmaj7", pattern: MUSIC_PATTERN_B },
    { chord: "Bm7", pattern: MUSIC_PATTERN_A },
    { chord: "Bm7", pattern: MUSIC_PATTERN_B },
    { chord: "Gmaj7", pattern: MUSIC_PATTERN_A },
    { chord: "Gmaj7", pattern: MUSIC_PATTERN_B },
    { chord: "A7sus4", pattern: MUSIC_PATTERN_A },
    { chord: "A7", pattern: MUSIC_PATTERN_B },
  ];

  class RomanticMusic {
    constructor() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error("Web Audio is not supported in this browser.");

      this.ctx = new AudioContextClass();
      this.playing = false;
      this.starting = false;
      this.initialized = false;
      this.timer = null;
      this.barIndex = 0;
      this.nextBarTime = 0;

      this.tempo = 76;
      this.beat = 60 / this.tempo;
      this.bar = this.beat * 4;

      // Master chain with a gentle compressor to keep the volume soft and even.
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -20;
      this.compressor.knee.value = 24;
      this.compressor.ratio.value = 3;
      this.compressor.attack.value = 0.02;
      this.compressor.release.value = 0.25;

      this.master.connect(this.compressor);
      this.compressor.connect(this.ctx.destination);

      // Dry signal plus a long, soft reverb for a music-box-in-a-room feeling.
      this.dry = this.ctx.createGain();
      this.dry.gain.value = 0.9;
      this.dry.connect(this.master);

      this.wet = this.ctx.createGain();
      this.wet.gain.value = 0.34;
      this.wet.connect(this.master);

      this.reverb = this.ctx.createConvolver();
      this.reverb.buffer = this.makeImpulse(2.8, 2.4);
      this.reverb.connect(this.wet);

      this.toneFilter = this.ctx.createBiquadFilter();
      this.toneFilter.type = "lowpass";
      this.toneFilter.frequency.value = 5200;
      this.toneFilter.Q.value = 0.3;
      this.toneFilter.connect(this.dry);
      this.toneFilter.connect(this.reverb);
    }

    makeImpulse(seconds, decay) {
      const rate = this.ctx.sampleRate;
      const length = Math.floor(rate * seconds);
      const impulse = this.ctx.createBuffer(2, length, rate);

      for (let channel = 0; channel < 2; channel += 1) {
        const data = impulse.getChannelData(channel);
        for (let i = 0; i < length; i += 1) {
          const t = i / length;
          const fadeIn = 1 - Math.exp(-i / (rate * 0.006));
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * fadeIn;
        }
      }
      return impulse;
    }

    midiToFreq(note) {
      return 440 * Math.pow(2, (note - 69) / 12);
    }

    async start() {
      if (this.playing || this.starting) return;
      this.starting = true;

      try {
        if (this.ctx.state !== "running") {
          // Some browsers keep resume() pending until the first tap or key press.
          await Promise.race([
            this.ctx.resume(),
            new Promise((resolve) => window.setTimeout(resolve, 250)),
          ]);
        }
        if (this.ctx.state !== "running") throw new Error("Audio playback was blocked by the browser.");
      } catch (error) {
        this.starting = false;
        throw error;
      }

      this.playing = true;
      this.starting = false;

      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
      this.master.gain.exponentialRampToValueAtTime(0.72, now + 1.6);

      if (!this.initialized) {
        this.nextBarTime = now + 0.15;
        this.barIndex = 0;
        this.initialized = true;
      }

      this.timer = window.setInterval(() => this.schedule(), 120);
      this.schedule();
    }

    async stop() {
      this.starting = false;
      this.playing = false;

      if (this.timer) {
        window.clearInterval(this.timer);
        this.timer = null;
      }
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
      this.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

      window.setTimeout(() => {
        if (!this.playing && this.ctx && this.ctx.state === "running") {
          this.ctx.suspend().catch(() => {});
        }
      }, 520);
    }

    schedule() {
      if (!this.playing) return;

      const now = this.ctx.currentTime;
      if (this.nextBarTime < now - 0.15) this.nextBarTime = now + 0.12;

      while (this.nextBarTime < now + 0.35) {
        this.scheduleBar(this.barIndex % MUSIC_PROGRESSION.length, this.nextBarTime);
        this.nextBarTime += this.bar;
        this.barIndex += 1;
      }
    }

    scheduleBar(index, time) {
      const { chord: chordName, pattern } = MUSIC_PROGRESSION[index];
      const chord = MUSIC_CHORDS[chordName];
      const eighth = this.beat / 2;

      this.playPad(chord.pad, time, this.bar);
      this.playBass(chord.bass, time, this.bar);

      pattern.forEach((toneIndex, step) => {
        if (toneIndex === null) return;
        const note = chord.arp[toneIndex];
        if (note === undefined) return;

        const velocity = step === 0 ? 1 : step === 4 ? 0.86 : 0.72;
        const tinyHumanTouch = step === 0 ? 0 : rand(-0.006, 0.006);
        this.playMusicBox(note, time + step * eighth + tinyHumanTouch, velocity, step);
      });
    }

    playMusicBox(note, time, velocity, step) {
      const frequency = this.midiToFreq(note);
      const duration = 2.1;

      const envelope = this.ctx.createGain();
      envelope.gain.setValueAtTime(0.0001, time);
      envelope.gain.exponentialRampToValueAtTime(0.078 * velocity, time + 0.014);
      envelope.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      let output = this.toneFilter;
      let panner = null;

      if (typeof this.ctx.createStereoPanner === "function") {
        panner = this.ctx.createStereoPanner();
        panner.pan.value = step % 2 === 0 ? -0.2 : 0.2;
        panner.connect(this.toneFilter);
        output = panner;
      }
      envelope.connect(output);

      const fundamental = this.ctx.createOscillator();
      fundamental.type = "triangle";
      fundamental.frequency.value = frequency;

      const shimmer = this.ctx.createOscillator();
      shimmer.type = "sine";
      shimmer.frequency.value = frequency * 2;

      const shimmerGain = this.ctx.createGain();
      shimmerGain.gain.value = 0.2;

      fundamental.connect(envelope);
      shimmer.connect(shimmerGain);
      shimmerGain.connect(envelope);

      fundamental.start(time);
      shimmer.start(time);
      fundamental.stop(time + duration + 0.05);
      shimmer.stop(time + duration + 0.05);

      fundamental.onended = () => {
        try {
          envelope.disconnect();
          shimmerGain.disconnect();
          if (panner) panner.disconnect();
        } catch (error) {
          /* The node was already disconnected. Nothing to do. */
        }
      };
    }

    playPad(notes, time, barLength) {
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.Q.value = 0.4;
      filter.frequency.setValueAtTime(620, time);
      filter.frequency.linearRampToValueAtTime(1100, time + barLength * 0.5);
      filter.frequency.linearRampToValueAtTime(650, time + barLength + 1.5);

      filter.connect(this.dry);
      filter.connect(this.reverb);

      notes.forEach((note, index) => {
        const oscillator = this.ctx.createOscillator();
        oscillator.type = index % 2 === 0 ? "triangle" : "sine";
        oscillator.frequency.value = this.midiToFreq(note);
        oscillator.detune.value = index % 2 === 0 ? -3 : 4;

        const envelope = this.ctx.createGain();
        const peak = 0.022;
        envelope.gain.setValueAtTime(0.0001, time);
        envelope.gain.exponentialRampToValueAtTime(peak, time + 1.15);
        envelope.gain.setValueAtTime(peak, time + barLength - 0.1);
        envelope.gain.exponentialRampToValueAtTime(0.0001, time + barLength + 1.55);

        oscillator.connect(envelope);
        envelope.connect(filter);
        oscillator.start(time);
        oscillator.stop(time + barLength + 1.7);

        oscillator.onended = () => {
          try {
            envelope.disconnect();
          } catch (error) {
            /* The node was already disconnected. Nothing to do. */
          }
        };
      });

      // Clean up the shared pad filter once its final note has finished.
      window.setTimeout(
        () => {
          try {
            filter.disconnect();
          } catch (error) {
            /* The node was already disconnected. Nothing to do. */
          }
        },
        Math.max(0, (time + barLength + 1.8 - this.ctx.currentTime) * 1000)
      );
    }

    playBass(note, time, barLength) {
      const frequency = this.midiToFreq(note);

      const envelope = this.ctx.createGain();
      envelope.gain.setValueAtTime(0.0001, time);
      envelope.gain.exponentialRampToValueAtTime(0.07, time + 0.09);
      envelope.gain.setValueAtTime(0.07, time + barLength * 0.42);
      envelope.gain.exponentialRampToValueAtTime(0.0001, time + barLength * 0.97);
      envelope.connect(this.dry);

      const fundamental = this.ctx.createOscillator();
      fundamental.type = "sine";
      fundamental.frequency.value = frequency;

      // A quiet octave above helps the bass stay audible on phone speakers.
      const octave = this.ctx.createOscillator();
      octave.type = "sine";
      octave.frequency.value = frequency * 2;
      const octaveGain = this.ctx.createGain();
      octaveGain.gain.value = 0.38;

      fundamental.connect(envelope);
      octave.connect(octaveGain);
      octaveGain.connect(envelope);

      fundamental.start(time);
      octave.start(time);
      fundamental.stop(time + barLength + 0.05);
      octave.stop(time + barLength + 0.05);

      fundamental.onended = () => {
        try {
          envelope.disconnect();
          octaveGain.disconnect();
        } catch (error) {
          /* The node was already disconnected. Nothing to do. */
        }
      };
    }
  }

  function initMusic() {
    const button = els.musicToggle;
    const title = els.musicTitle;
    if (!button) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    let pendingStart = null;

    const setButtonState = (isPlaying) => {
      button.classList.toggle("is-playing", isPlaying);
      button.setAttribute("aria-pressed", String(isPlaying));
      button.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
      if (title) title.textContent = isPlaying ? "Pause music" : "Play music";
    };

    const markUnavailable = () => {
      button.disabled = true;
      if (title) title.textContent = "Music unavailable";
    };

    if (!AudioContextClass) {
      markUnavailable();
      return;
    }

    const ensurePlaying = () => {
      if (music && music.playing) {
        setButtonState(true);
        return Promise.resolve(true);
      }
      if (pendingStart) return pendingStart;

      pendingStart = (async () => {
        try {
          if (!music) music = new RomanticMusic();
          await music.start();
          setButtonState(true);
          return true;
        } catch (error) {
          // Browsers block sound until the first tap or key press. Stay ready and quiet.
          setButtonState(false);
          return false;
        } finally {
          pendingStart = null;
        }
      })();

      return pendingStart;
    };

    const gestureEvents = ["pointerdown", "touchstart", "keydown"];

    const removeGestureStart = () => {
      gestureEvents.forEach((type) => document.removeEventListener(type, handleGesture, true));
    };

    const attemptFromGesture = () => {
      ensurePlaying().then((started) => {
        if (started) {
          removeGestureStart();
          return;
        }
        // An autoplay attempt may have still been pending. Try once more now.
        ensurePlaying().then((retried) => {
          if (retried) removeGestureStart();
        });
      });
    };

    function handleGesture(event) {
      // The music button runs its own toggle, so its first tap does not double-start.
      if (event.type !== "keydown") {
        const target = event.target;
        if (target && target.closest && target.closest("#musicToggle")) return;
      }
      attemptFromGesture();
    }

    gestureEvents.forEach((type) => document.addEventListener(type, handleGesture, true));

    // Try to start right away. If the browser blocks autoplay, the listeners above
    // start the music on the first tap or key press (the first PIN digit).
    ensurePlaying().then((started) => {
      if (started) removeGestureStart();
    });

    button.addEventListener("click", async () => {
      if (music && music.playing) {
        await music.stop();
        setButtonState(false);
        return;
      }

      const started = await ensurePlaying();
      if (started) removeGestureStart();
    });
  }

  /* ========================================================================
     13. Start everything
     ======================================================================== */
  function init() {
    els = {
      body: document.body,
      lockScreen: document.getElementById("lockScreen"),
      lockCard: document.getElementById("lockCard"),
      heartLock: document.getElementById("heartLock"),
      keypad: document.getElementById("keypad"),
      pinDots: document.getElementById("pinDots"),
      pinStatus: document.getElementById("pinStatus"),
      app: document.getElementById("app"),
      floatingHearts: document.getElementById("floatingHearts"),
      fxCanvas: document.getElementById("fxCanvas"),
      gallery: document.getElementById("gallery"),
      memoryTemplate: document.getElementById("memoryTemplate"),
      lightbox: document.getElementById("lightbox"),
      lightboxStage: document.getElementById("lightboxStage"),
      lightboxImage: document.getElementById("lightboxImage"),
      lightboxCounter: document.getElementById("lightboxCounter"),
      lightboxTitle: document.getElementById("lightboxTitle"),
      lightboxPrev: document.getElementById("lightboxPrev"),
      lightboxNext: document.getElementById("lightboxNext"),
      lightboxClose: $(".lightbox__close", document.getElementById("lightbox")),
      musicToggle: document.getElementById("musicToggle"),
      musicTitle: document.getElementById("musicTitle"),
      letterScroll: document.getElementById("letterScroll"),
      letterScrollHint: document.getElementById("letterScrollHint"),
      letterScrollHintText: document.getElementById("letterScrollHintText"),
      pageLetter: document.getElementById("page-letter"),
    };

    initFloatingHearts();
    initSparkleCanvas();
    buildGallery();
    initReveals();
    initPin();
    initNavigation();
    initLetterScroll();
    initLightbox();
    initDaysCounter();
    initWish();
    initMusic();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
