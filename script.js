/**
 * PROJECTS DATA
 * -------------
 * This is the only place you touch to add a new project to the site.
 * The list starts empty on purpose — when it's empty, the whole
 * Projects section stays hidden (see render logic below), so the
 * page doesn't show an awkward "nothing here yet" gap.
 *
 * To add a project later, add an object to this array, e.g.:
 *
 * {
 *   title: "beaconAmber",
 *   description: "A web app for ...",
 *   tech: "Node.js, Postgres, ...",
 *   url: "https://beaconamber.com"
 * }
 *
 * The layout (cards, spacing, section heading) is already built to
 * handle any number of entries — you never need to touch index.html
 * or style.css just to add a project.
 */
const projects = [
  {
    title: "beaconAmber",
    description: "Safety check-in timer app — alerts your emergency contacts via SMS/WhatsApp if you don't check in on time.",
    tech: "FastAPI · React · PostgreSQL",
    url: "https://beaconamber.onrender.com",
  },
  {
    title: "Mailsh",
    description: "Interactive CLI email client with SMTP profiles, templates, bulk sending, scheduling, and an MCP server for automation.",
    tech: "Python",
    url: "https://github.com/yemi-sh/Mailsh",
  },
  {
    title: "claudeaibridge",
    description: "Gives free-plan claude.ai users a Claude-Code-like coding agent on their own machine — file and shell access via a local MCP server, gated behind real OAuth consent.",
    tech: "Python · MCP · OAuth 2.1",
    url: "https://github.com/yemi-sh/claudeaibridge",
  },
];

function renderProjects() {
  const section = document.getElementById("projects");
  if (!section || projects.length === 0) return;

  const heading = document.createElement("p");
  heading.className = "projects__heading";
  heading.textContent = "Projects";

  const grid = document.createElement("div");
  grid.className = "projects__grid";

  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    card.innerHTML = `
      <h3 class="project-card__title">${project.title}</h3>
      <p class="project-card__desc">${project.description}</p>
      ${project.tech ? `<p class="project-card__tech">${project.tech}</p>` : ""}
      ${project.url ? `<a class="project-card__link" href="${project.url}" target="_blank" rel="noopener noreferrer">visit &rarr;</a>` : ""}
    `;

    grid.appendChild(card);
  });

  section.appendChild(heading);
  section.appendChild(grid);
  section.hidden = false;
}

renderProjects();

/**
 * SCROLL REVEAL
 * -------------
 * Sections carry a `.reveal` class (opacity 0, shifted down slightly in CSS).
 * As each one scrolls into view, we add `.is-visible`, which CSS transitions
 * into place. IntersectionObserver only fires once per element (we unobserve
 * after revealing), so this is a one-time "enter" animation, not something
 * that re-triggers on scroll-up.
 */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  // Respect users who've asked for less motion: show everything immediately.
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
}

initScrollReveal();

/**
 * TERMINAL TYPEWRITER
 * --------------------
 * Types each line's text one character at a time, in sequence,
 * directly into real text content (not a CSS width trick) — so it
 * wraps naturally on narrow screens instead of clipping, and it
 * starts on a real trigger (page load) instead of racing the
 * hero's own fade-in animation.
 */
function typeSequence(steps, onDone) {
  let stepIndex = 0;

  function typeStep() {
    if (stepIndex >= steps.length) {
      if (onDone) onDone();
      return;
    }
    const { el, text, speed } = steps[stepIndex];
    let charIndex = 0;

    const interval = setInterval(() => {
      charIndex++;
      el.textContent = text.slice(0, charIndex);
      if (charIndex >= text.length) {
        clearInterval(interval);
        stepIndex++;
        setTimeout(typeStep, 450); // brief pause before the next line starts
      }
    }, speed);
  }

  typeStep();
}

function initTerminalTypewriter() {
  const cmd1 = document.getElementById("type-cmd1");
  const out1 = document.getElementById("type-out1");
  const cmd2 = document.getElementById("type-cmd2");
  const out2Text = document.getElementById("type-out2-text");
  const cursor = document.getElementById("type-cursor");
  if (!cmd1 || !out1 || !cmd2 || !out2Text || !cursor) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    cmd1.textContent = "whoami";
    out1.textContent = "Yemi Showunmi";
    cmd2.textContent = "status --current";
    out2Text.textContent = "Software developer, Linux systems admin, full-time tinkerer";
    cursor.hidden = false;
    return;
  }

  typeSequence(
    [
      { el: cmd1, text: "whoami", speed: 130 },
      { el: out1, text: "Yemi Showunmi", speed: 85 },
      { el: cmd2, text: "status --current", speed: 105 },
      { el: out2Text, text: "Software developer, Linux systems admin, full-time tinkerer", speed: 65 },
    ],
    () => {
      cursor.hidden = false;
    }
  );
}

initTerminalTypewriter();

/**
 * PILL TOOLTIPS
 * -------------
 * One shared, real DOM element (not a CSS pseudo-element) is reused
 * for every pill's tooltip. Being a real element means we can measure
 * it and the pill's position with getBoundingClientRect, then clamp
 * its horizontal position so it never runs off the left or right edge
 * of the screen — something a pure-CSS centered tooltip can't do,
 * since CSS has no way to know where the viewport edge is relative
 * to a specific element.
 */
function initPillTooltips() {
  const tooltip = document.getElementById("shared-tooltip");
  const pills = document.querySelectorAll(".pill[data-tooltip]");
  if (!tooltip || !pills.length) return;

  const EDGE_MARGIN = 12; // minimum gap to keep between the tooltip and the screen edge
  const GAP_ABOVE_PILL = 10;
  let currentPill = null;

  function showTooltip(pill) {
    if (currentPill && currentPill !== pill) {
      currentPill.classList.remove("pill--tooltip-source");
    }
    currentPill = pill;
    tooltip.textContent = pill.dataset.tooltip;
    tooltip.classList.add("is-visible");
    pill.classList.add("pill--tooltip-source");

    // Measure after the text is set (size depends on content), then
    // clamp the horizontal position to stay fully on-screen.
    const pillRect = pill.getBoundingClientRect();
    const tooltipWidth = tooltip.offsetWidth;
    const tooltipHeight = tooltip.offsetHeight;

    let left = pillRect.left + pillRect.width / 2 - tooltipWidth / 2;
    const maxLeft = window.innerWidth - tooltipWidth - EDGE_MARGIN;
    left = Math.max(EDGE_MARGIN, Math.min(left, maxLeft));

    const top = pillRect.top - tooltipHeight - GAP_ABOVE_PILL;

    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }

  function hideTooltip() {
    tooltip.classList.remove("is-visible");
    if (currentPill) {
      currentPill.classList.remove("pill--tooltip-source");
      currentPill = null;
    }
  }

  // Devices with a real hovering pointer (mouse/trackpad) get hover +
  // keyboard-focus behavior. Touch devices get a SEPARATE, tap-only
  // path with no hover listeners at all — mixing the two on the same
  // element is what caused a single tap to fire a synthetic
  // mouseenter-then-mouseleave and undo itself before the tap finished.
  const supportsRealHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (supportsRealHover) {
    pills.forEach((pill) => {
      pill.addEventListener("mouseenter", () => showTooltip(pill));
      pill.addEventListener("mouseleave", hideTooltip);
      pill.addEventListener("focus", () => showTooltip(pill));
      pill.addEventListener("blur", hideTooltip);
    });
  } else {
    pills.forEach((pill) => {
      pill.addEventListener("click", (event) => {
        event.stopPropagation();
        if (currentPill === pill) {
          hideTooltip();
        } else {
          showTooltip(pill);
        }
      });
    });
    document.addEventListener("click", hideTooltip);
    // The tooltip is positioned once, at tap time, relative to the pill.
    // It doesn't track the pill as the page scrolls, so it would end up
    // floating detached from it — dismiss it instead of letting that happen.
    window.addEventListener("scroll", hideTooltip, { passive: true });
  }
}

initPillTooltips();
