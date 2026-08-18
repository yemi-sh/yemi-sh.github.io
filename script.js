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
