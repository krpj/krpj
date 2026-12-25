/* ============================================================================
   KRPJ PORTFOLIO — SITE CONTROLLER
   ---------------------------------------------------------------------------
   Responsibilities:
   • Read the single editable source of truth in data/site-data.js.
   • Apply profile/theme settings consistently across every page.
   • Build repeatable lists (education, skills, projects, services, books, music).
   • Provide the mobile navigation, theme switch and current copyright year.

   Keep personal copy and data in data/site-data.js. Keep presentation rules in
   css/style.css. This separation means routine edits do not require code edits.
   ============================================================================ */

(() => {
  "use strict";

  const site = window.KRPJ_SITE || {};
  const profile = site.profile || {};
  const theme = site.theme || {};
  const body = document.body;

  // =========================================================================
  // HTML ESCAPING
  // =========================================================================

  /* Escape user-editable strings before inserting them into generated markup.
       This prevents accidental HTML interpretation when a name or description
       contains characters such as <, > or &. */

  const escapeHTML = (value = "") =>
    String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );

  // =========================================================================
  // THEME CONFIGURATION
  // =========================================================================

  /* Apply the configurable palette as CSS custom properties. The stylesheet
       owns all layout and effects; these variables only supply the chosen hues. */

  const root = document.documentElement;

  root.style.setProperty("--bg", theme.background || "#020609");
  root.style.setProperty("--panel", theme.panel || "#07151b");
  root.style.setProperty("--panel2", theme.panelAlt || "#0b2028");
  root.style.setProperty("--text", theme.text || "#d8faff");
  root.style.setProperty("--muted", theme.muted || "#82aab4");
  root.style.setProperty("--line", theme.line || "#174451");
  root.style.setProperty("--accent", theme.primary || "#38f8d2");
  root.style.setProperty("--accent2", theme.secondary || "#ff3cac");
  root.style.setProperty("--accent3", theme.tertiary || "#a879ff");
  root.style.setProperty("--glow", theme.glow || theme.primary || "#38f8d2");
  root.style.setProperty("--grid-opacity", theme.gridOpacity || "0.22");
  root.style.setProperty("--scanline-opacity", theme.scanlineOpacity || "0.12");
  root.style.setProperty("--animation-speed", theme.animationSpeed || "1");

  // =========================================================================
  // GLOBAL BRANDING, FOOTER AND CONTACT LINKS
  // =========================================================================

  /* Global brand, footer, metadata and contact links. These selectors exist on
       every page, so changing a profile field updates the entire site. */

  document.querySelectorAll(".brand").forEach((el) => {
    el.innerHTML = `${escapeHTML(profile.brand || "KRPJ")}<span>.</span>`;
  });

  /* The split-line hero name is composed from the same profile value, so the
       owner can change the name once without hunting through page markup. */

  const heroName = document.querySelector(".hero h1");

  if (heroName && profile.name) {
    const nameParts = profile.name.trim().split(/\s+/);
    const firstName = nameParts.shift() || "";
    const remainingName = nameParts.join(" ");

    heroName.innerHTML = `${escapeHTML(firstName)}${remainingName ? `<br><em>${escapeHTML(remainingName)}.</em>` : ""}`;
  }

  document.querySelectorAll(".footer-inner p").forEach((el) => {
    el.textContent =
      profile.footerLine || "Built with curiosity, care & a little code.";
  });

  /* Copyright notice with interactive licence tooltip */

  const licenseText =
    "All rights reserved. The original text, artwork, visual design and source code on this website are protected by copyright. Copying, republishing, modifying or redistributing original material requires prior written permission from Pradeep Jha. Third-party software, libraries and media remain subject to their respective licences.";

  document.querySelectorAll(".footer-inner small").forEach((el) => {
    el.innerHTML = `© <span data-year>${new Date().getFullYear()}</span> ${escapeHTML(profile.copyright || profile.name || "")}`;

    el.classList.add("copyright-license");
    el.tabIndex = 0;

    el.setAttribute("aria-label", "Copyright and licence information");

    const tooltip = document.createElement("span");
    tooltip.className = "copyright-tooltip";
    tooltip.textContent = licenseText;

    el.appendChild(tooltip);
  });

  document.querySelectorAll(".footer-links a").forEach((link) => {
    const label = link.textContent.toLowerCase();

    if (label.includes("github")) {
      link.href = profile.github || "#";
    }

    if (label.includes("linkedin")) {
      link.href = profile.linkedin || "#";
    }

    if (label.includes("email")) {
      link.href = `mailto:${profile.email || ""}`;
    }
  });

  // =========================================================================
  // EDITABLE TEXT BINDINGS
  // =========================================================================

  /* Bind selected visible text to the editable data file. */

  const textBindings = {
    "[data-site-name]": profile.name,
    "[data-site-role]": profile.headline,
    "[data-site-location]": profile.location,
    "[data-site-short-location]": profile.shortLocation,
    "[data-site-availability]": profile.availability,
    "[data-site-email]": profile.email,
    "[data-site-company]": profile.company,
    "[data-site-intro]": site.introduction?.hero,
    "[data-site-about-lead]": site.introduction?.aboutLead,
    "[data-about-story]": site.introduction?.aboutStory,
    "[data-site-about-body]": site.introduction?.aboutBody,
    "[data-site-personal-note]": site.introduction?.personalNote,
  };

  Object.entries(textBindings).forEach(([selector, value]) => {
    if (value == null) return;

    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = value;
    });
  });

  // =========================================================================
  // BROWSER TITLE AND EMAIL DESTINATIONS
  // =========================================================================

  /* Update browser title and contact destinations using editable profile data. */

  if (
    document.title.includes("Pradeep Jha") ||
    document.title.includes("KRPJ")
  ) {
    document.title = document.title.replace(
      /Pradeep Jha|KRPJ/g,
      profile.name || "KRPJ",
    );
  }

  document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
    a.href = `mailto:${profile.email || ""}`;
  });

  document.querySelectorAll("[data-contact-email]").forEach((el) => {
    el.textContent = `${profile.email || ""} ↗`;
  });

  // =========================================================================
  // GENERIC LIST RENDERER
  // =========================================================================

  /* Generic list renderer. The HTML page supplies a target container and this
       function creates each item from the relevant array in site-data.js. */

  const renderList = (selector, items, template) => {
    const target = document.querySelector(selector);

    if (!target || !Array.isArray(items)) return;

    target.innerHTML = items
      .map((item, index) => template(item, index))
      .join("");
  };

  // =========================================================================
  // EDUCATION
  // =========================================================================

  renderList(
    "[data-render='education']",
    site.education,
    (item) => `
        <div class="timeline-item">
            <span class="timeline-date">${escapeHTML(item.year)}</span>
            <div>
                <h3>${escapeHTML(item.title)}</h3>
                <p>${escapeHTML(item.institution)}</p>
            </div>
        </div>
    `,
  );

  // =========================================================================
  // SKILLS
  // =========================================================================

  renderList(
    "[data-render='skills']",
    site.skills,
    (item) => `
        <div class="skill-group">
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.items)}</p>
        </div>
    `,
  );

  // =========================================================================
  // WORK EXPERIENCE
  // =========================================================================

  renderList(
    "[data-render='experience-duties']",
    site.experience?.duties,
    (item) => `<li>${escapeHTML(item)}</li>`,
  );

  // =========================================================================
  // PROJECTS
  // =========================================================================

  renderList(
    "[data-render='projects']",
    site.projects,
    (item, index) => `
        <article class="project-card">
            <div class="project-art data-project-art">
                <div class="project-art-glyph">0${index + 1}</div>
                <span>PROJECT NODE // ${String(index + 1).padStart(2, "0")}</span>
            </div>

            <div class="project-content">
                <span class="tag">${escapeHTML(item.category)}</span>
                <h2>${escapeHTML(item.title)}</h2>
                <p>${escapeHTML(item.description)}</p>
                <p class="project-meta">${escapeHTML(item.tools)}</p>

                ${
                  item.url
                    ? `<a class="text-link" href="${escapeHTML(item.url)}" target="_blank" rel="noreferrer">Open project ↗</a>`
                    : ""
                }
            </div>
        </article>
    `,
  );

  // =========================================================================
  // SERVICES
  // =========================================================================

  renderList(
    "[data-render='services']",
    site.services,
    (item, index) => `
        <article class="service-card">
            <span>${String(index + 1).padStart(2, "0")} / ${escapeHTML(item.category)}</span>
            <h2>${escapeHTML(item.title)}</h2>
            <p>${escapeHTML(item.description)}</p>
        </article>
    `,
  );

  // =========================================================================
  // BOOKS
  // =========================================================================

  renderList(
    "[data-render='books']",
    site.books,
    (item) => `
        <article class="book-card">
            <div class="book-cover ${escapeHTML(item.coverClass)}">
                <span>${escapeHTML(item.coverTop)}</span>
                <b>${escapeHTML(item.coverTitle)}</b>
                <small>${escapeHTML(item.coverBottom)}</small>
            </div>

            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.author)}</p>
        </article>
    `,
  );

  // =========================================================================
  // MUSIC
  // =========================================================================

  renderList(
    "[data-render='music']",
    site.music,
    (item, index) => `
        <div>
            <span>${String(index + 1).padStart(2, "0")}</span>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.description)}</p>
        </div>
    `,
  );

  // =========================================================================
  // HOMEPAGE STATISTICS
  // =========================================================================

  renderList(
    "[data-render='statistics']",
    site.statistics,
    (item) => `
        <div class="stat">
            <strong>${escapeHTML(item.value)}</strong>
            <p>${escapeHTML(item.label)}</p>
        </div>
    `,
  );

  // =========================================================================
  // PLAYGROUND GAME LABELS
  // =========================================================================

  /* Playground labels are configurable too; game rules stay in games.js. */

  Object.entries(site.games || {}).forEach(([key, game]) => {
    document.querySelectorAll(`[data-game-title="${key}"]`).forEach((el) => {
      el.textContent = game.title || el.textContent;
    });

    document
      .querySelectorAll(`[data-game-instruction="${key}"]`)
      .forEach((el) => {
        el.textContent = game.instruction || el.textContent;
      });
  });

  // =========================================================================
  // EXPERIENCE HEADING
  // =========================================================================

  /* Experience heading is data-driven as well. */

  document.querySelectorAll("[data-experience-role]").forEach((el) => {
    el.textContent = site.experience?.role || "";
  });

  document.querySelectorAll("[data-experience-company]").forEach((el) => {
    el.textContent = site.experience?.company || "";
  });

  // =========================================================================
  // LIGHT / DARK THEME SWITCH
  // =========================================================================

  /* Persistent light/dark preference. The site defaults to its intended dark
       sci-fi palette, but visitors can switch to the accessible light variant. */

  const savedTheme = localStorage.getItem("krpj-theme");

  if (
    savedTheme === "light" ||
    document.documentElement.classList.contains("light-theme")
  ) {
    body.classList.add("light");
    document.documentElement.classList.add("light-theme");
  }

  document.querySelector(".theme-toggle")?.addEventListener("click", () => {
    body.classList.toggle("light");

    document.documentElement.classList.toggle(
      "light-theme",
      body.classList.contains("light"),
    );

    localStorage.setItem(
      "krpj-theme",
      body.classList.contains("light") ? "light" : "dark",
    );
  });

  // =========================================================================
  // MOBILE NAVIGATION
  // =========================================================================

  /* Mobile navigation opens as a compact overlay below the sticky header. */

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  menuButton?.addEventListener("click", () => {
    const isOpen = navigation?.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  navigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");

      menuButton?.setAttribute("aria-expanded", "false");
    });
  });

  // =========================================================================
  // SHARED SYNTHESIZED SCI-FI AUDIO
  // =========================================================================

  /* Shared synthesized sci-fi audio. No copyrighted recordings or remote audio
       files are used: Web Audio creates a quiet page ambience and short UI tones.
       Browsers require a visitor gesture before audio can begin. */

  const savedSound = localStorage.getItem("krpj-sound");

  const audioPrefs = {
    enabled:
      savedSound === "on"
        ? true
        : savedSound === "off"
          ? false
          : theme.soundsEnabled !== false,

    master: Number(localStorage.getItem("krpj-master") ?? 0.55),

    ambient: Number(
      localStorage.getItem("krpj-ambient") ?? theme.ambientVolume ?? 0.12,
    ),

    effects: Number(
      localStorage.getItem("krpj-effects") ?? theme.effectsVolume ?? 0.28,
    ),
  };

  let audioContext = null;
  let ambientNodes = [];
  let ambientGain = null;

  const audioPage =
    location.pathname.split("/").pop().replace(".html", "") || "home";

  const audioProfiles = {
    index: [55, 82],
    about: [62, 93],
    projects: [48, 72],
    services: [58, 87],
    personal: [44, 66],
    playground: [70, 105],
    contact: [52, 78],
  };

  // =========================================================================
  // AUDIO TONE GENERATOR
  // =========================================================================

  function audioTone(
    freq = 440,
    duration = 0.09,
    type = "sine",
    volume = 0.12,
  ) {
    if (!audioContext || !audioPrefs.enabled) return;

    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc.type = type;

    osc.frequency.setValueAtTime(freq, audioContext.currentTime);

    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);

    gain.gain.exponentialRampToValueAtTime(
      Math.max(0.0002, volume * audioPrefs.master * audioPrefs.effects),
      audioContext.currentTime + 0.012,
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      audioContext.currentTime + duration,
    );

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.start();
    osc.stop(audioContext.currentTime + duration + 0.02);
  }

  // =========================================================================
  // AMBIENT AUDIO
  // =========================================================================

  function startAmbient() {
    if (!audioPrefs.enabled || !audioContext || ambientNodes.length) {
      return;
    }

    const [f1, f2] = audioProfiles[audioPage] || audioProfiles.index;

    ambientGain = audioContext.createGain();

    ambientGain.gain.value = audioPrefs.master * audioPrefs.ambient;

    ambientGain.connect(audioContext.destination);

    [f1, f2].forEach((f, i) => {
      const o = audioContext.createOscillator();
      const g = audioContext.createGain();

      o.type = i ? "sine" : "triangle";
      o.frequency.value = f;

      g.gain.value = i ? 0.13 : 0.2;

      o.connect(g);
      g.connect(ambientGain);

      o.start();

      ambientNodes.push(o, g);
    });
  }

  function stopAmbient() {
    ambientNodes.forEach((n) => {
      try {
        n.stop?.();
      } catch (e) {
        // Ignore nodes that have already stopped.
      }
    });

    ambientNodes = [];

    if (ambientGain) {
      ambientGain.disconnect();
      ambientGain = null;
    }
  }

  // =========================================================================
  // AUDIO ENABLE / DISABLE
  // =========================================================================

  async function enableAudio() {
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();

      if (audioContext.state === "suspended") {
        await audioContext.resume();
      }

      audioPrefs.enabled = true;

      localStorage.setItem("krpj-sound", "on");

      startAmbient();

      audioTone(660, 0.12, "sine", 0.2);

      soundButton.textContent = "SOUND ON";
      soundButton.setAttribute("aria-pressed", "true");

      soundPrompt.hidden = true;
    } catch (e) {
      soundPrompt.hidden = false;
    }
  }

  function disableAudio() {
    audioPrefs.enabled = false;

    localStorage.setItem("krpj-sound", "off");

    stopAmbient();

    soundPrompt.hidden = true;

    soundButton.textContent = "SOUND OFF";
    soundButton.setAttribute("aria-pressed", "false");
  }

  // =========================================================================
  // AUDIO CONTROL PANEL
  // =========================================================================

  const soundDock = document.createElement("div");

  soundDock.className = "sound-dock";

  soundDock.innerHTML = `
        <button type="button" class="sound-toggle" aria-pressed="false">
            SOUND OFF
        </button>

        <div class="sound-panel" hidden>
            <strong> AUDIO INTERFACE</strong>

            <label>
                MASTER
                <input
                    id="sound-master"
                    type="range"
                    min="0"
                    max="1"
                    step=".05"
                >
            </label>

            <label>
                AMBIENT
                <input
                    id="sound-ambient"
                    type="range"
                    min="0"
                    max=".4"
                    step=".01"
                >
            </label>

            <label>
                INTERFACE FX
                <input
                    id="sound-effects"
                    type="range"
                    min="0"
                    max=".8"
                    step=".01"
                >
            </label>

            <small>ORIGINAL SYNTHESIZED SCI-FI TONES</small>
        </div>

        <div class="sound-prompt" hidden>
            ENABLE SYSTEM AUDIO?
            <button type="button">ACTIVATE</button>
        </div>
    `;

  body.append(soundDock);

  const soundButton = soundDock.querySelector(".sound-toggle");
  const soundPanel = soundDock.querySelector(".sound-panel");
  const soundPrompt = soundDock.querySelector(".sound-prompt");

  // =========================================================================
  // AUDIO CONTROL EVENTS
  // =========================================================================

  soundButton.addEventListener("click", () => {
    if (
      audioPrefs.enabled &&
      audioContext &&
      audioContext.state === "running"
    ) {
      disableAudio();
      return;
    }

    soundPanel.hidden = !soundPanel.hidden;
    soundPrompt.hidden = false;
  });

  soundPrompt.querySelector("button").addEventListener("click", enableAudio);

  // =========================================================================
  // AUDIO VOLUME SLIDERS
  // =========================================================================

  [
    ["master", "master"],
    ["ambient", "ambient"],
    ["effects", "effects"],
  ].forEach(([id, key]) => {
    const input = soundDock.querySelector("#sound-" + id);

    input.value = audioPrefs[key];

    input.addEventListener("input", () => {
      audioPrefs[key] = Number(input.value);

      localStorage.setItem("krpj-" + id, audioPrefs[key]);

      if (key === "ambient" && ambientGain) {
        ambientGain.gain.value = audioPrefs.master * audioPrefs.ambient;
      }

      if (key === "master" && ambientGain) {
        ambientGain.gain.value = audioPrefs.master * audioPrefs.ambient;
      }
    });
  });

  // =========================================================================
  // INITIAL AUDIO STATE
  // =========================================================================

  if (audioPrefs.enabled) {
    soundButton.textContent = "SOUND READY";

    soundButton.setAttribute("aria-pressed", "true");

    soundPrompt.hidden = false;

    soundPrompt.firstChild.textContent = "AUDIO PAUSED UNTIL INTERACTION ";
  }

  // =========================================================================
  // INTERFACE SOUND EFFECTS
  // =========================================================================

  document.querySelectorAll("button,.button,.main-nav a").forEach((el) => {
    el.addEventListener("click", () => {
      audioTone(520, 0.055, "square", 0.08);
    });
  });

  document.querySelectorAll(".theme-toggle").forEach((el) => {
    el.addEventListener("click", () => {
      audioTone(740, 0.12, "sine", 0.12);
    });
  });

  document.addEventListener("click", (event) => {
    if (
      event.target.closest(
        "#ttt-board,#chess-board,#sudoku-board,#number-pad,#picture-board",
      )
    ) {
      audioTone(390, 0.045, "triangle", 0.07);
    }
  });

  // =========================================================================
  // MATRIX-STYLE CODE RAIN
  // =========================================================================

  /* Matrix-style code rain. The canvas is purely decorative, sits behind the
       page content, scales with the viewport and is skipped when reduced motion
       is enabled. No external images or libraries are required for this effect. */

  const motionPreference = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  );

  if (!motionPreference?.matches) {
    const rainCanvas = document.createElement("canvas");

    rainCanvas.className = "matrix-rain";
    rainCanvas.setAttribute("aria-hidden", "true");

    document.body.prepend(rainCanvas);

    const rainContext = rainCanvas.getContext("2d", { alpha: true });

    const glyphs = "01アイウエオカキクケコサシスセソタチツテトナニヌネノ";

    let rainColumns = [];
    let rainWidth = 0;
    let rainHeight = 0;
    let lastRainFrame = 0;

    const rainFontSize = 15;

    // ---------------------------------------------------------------------
    // RESIZE CANVAS
    // ---------------------------------------------------------------------

    /* Recalculate the number of falling character streams on resize. */

    const resizeRain = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);

      rainWidth = window.innerWidth;
      rainHeight = window.innerHeight;

      rainCanvas.width = Math.floor(rainWidth * ratio);
      rainCanvas.height = Math.floor(rainHeight * ratio);

      rainCanvas.style.width = `${rainWidth}px`;
      rainCanvas.style.height = `${rainHeight}px`;

      rainContext.setTransform(ratio, 0, 0, ratio, 0, 0);

      rainColumns = Array.from(
        {
          length: Math.ceil(rainWidth / rainFontSize),
        },
        () => Math.random() * -80,
      );
    };

    // ---------------------------------------------------------------------
    // DRAW MATRIX RAIN
    // ---------------------------------------------------------------------

    /* Draw translucent trails so older characters fade instead of vanishing. */

    const drawRain = (timestamp) => {
      if (document.hidden) {
        window.requestAnimationFrame(drawRain);
        return;
      }

      if (timestamp - lastRainFrame > 48) {
        lastRainFrame = timestamp;

        rainContext.fillStyle = "rgba(1, 7, 10, 0.075)";

        rainContext.fillRect(0, 0, rainWidth, rainHeight);

        rainContext.font = `${rainFontSize}px 'Share Tech Mono', monospace`;

        rainContext.fillStyle = theme.primary || "#38f8d2";

        rainColumns.forEach((position, column) => {
          const character = glyphs[Math.floor(Math.random() * glyphs.length)];

          rainContext.globalAlpha = 0.16 + Math.random() * 0.28;

          rainContext.fillText(
            character,
            column * rainFontSize,
            position * rainFontSize,
          );

          if (position * rainFontSize > rainHeight && Math.random() > 0.975) {
            rainColumns[column] = 0;
          } else {
            rainColumns[column] += 0.55 + Math.random() * 0.35;
          }
        });

        rainContext.globalAlpha = 1;
      }

      window.requestAnimationFrame(drawRain);
    };

    // ---------------------------------------------------------------------
    // START MATRIX RAIN
    // ---------------------------------------------------------------------

    resizeRain();

    window.addEventListener("resize", resizeRain, { passive: true });

    window.requestAnimationFrame(drawRain);
  }

  // =========================================================================
  // LIVE SYSTEM CLOCK
  // =========================================================================

  /* A decorative live timestamp gives the interface a subtle system-console
       atmosphere. It is intentionally not used for any important functionality. */

  document.querySelectorAll("[data-system-time]").forEach((el) => {
    const updateClock = () => {
      el.textContent = new Date().toLocaleTimeString([], { hour12: false });
    };

    updateClock();

    window.setInterval(updateClock, 1000);
  });
})();
