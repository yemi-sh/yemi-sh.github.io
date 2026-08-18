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
 * PILL TOOLTIPS (mobile tap support)
 * ------------------------------------
 * Hover and keyboard-focus already show tooltips via pure CSS
 * (:hover / :focus-visible on .pill in style.css) — no JS needed
 * for desktop. Touchscreens have no hover state though, so tapping
 * a pill here toggles a `.tooltip-active` class instead, and tapping
 * anywhere else closes whichever one is open.
 */
function initPillTooltips() {
  const pills = document.querySelectorAll(".pill[data-tooltip]");
  if (!pills.length) return;

  pills.forEach((pill) => {
    pill.addEventListener("click", (event) => {
      const wasActive = pill.classList.contains("tooltip-active");
      pills.forEach((p) => p.classList.remove("tooltip-active"));
      if (!wasActive) pill.classList.add("tooltip-active");
      event.stopPropagation();
    });
  });

  document.addEventListener("click", () => {
    pills.forEach((p) => p.classList.remove("tooltip-active"));
  });
}

initPillTooltips();
