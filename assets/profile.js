/* =====================================================================
   YOUR PROFILE — edit this once and it updates the header on every page.
   ===================================================================== */
const PROFILE = {
  name: "Full Name",
  bio: "Brief Description. Lorem ipsum dolor sit amet, consectetur adipiscing elit. " +
       "Sed ac lorem at odio dictum semper. Nulla fermentum consequat nulla, a commodo " +
       "justo elementum vitae. Sed sodales auctor nisl cursus sagittis.",

  // Path to your headshot, relative to the site root (e.g. "assets/face.jpg").
  // Leave as "" to show the grey "Face" placeholder.
  photo: "",

  // Leave any of these as "" to hide that icon.
  linkedin: "https://www.linkedin.com/in/your-handle",
  email:    "you@example.com",
  github:   "https://github.com/LookOutItsABird",
};
/* ===================================================================== */

(function () {
  const root = new URL("..", document.currentScript.src); // the site's root folder
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const icons = {
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
  };

  const links = [
    PROFILE.linkedin && `<a href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">${icons.linkedin}</a>`,
    PROFILE.email && `<a href="mailto:${esc(PROFILE.email)}" aria-label="Email" title="Email">${icons.email}</a>`,
    PROFILE.github && `<a href="${esc(PROFILE.github)}" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">${icons.github}</a>`,
  ].filter(Boolean).join("");

  const face = PROFILE.photo
    ? `<img class="face" src="${esc(new URL(PROFILE.photo, root).href)}" alt="Photo of ${esc(PROFILE.name)}">`
    : `<div class="face placeholder">Face</div>`;

  document.querySelectorAll("[data-profile]").forEach((el) => {
    el.classList.add("profile");
    el.innerHTML = `${face}
      <div>
        <h1>${esc(PROFILE.name)}</h1>
        <p class="bio">${esc(PROFILE.bio)}</p>
        <div class="socials">${links}</div>
      </div>`;
  });

  // Use the name in the browser tab and footer too.
  document.title = document.title.replace("Portfolio", PROFILE.name);
  const brand = document.querySelector("header.site .brand");
  if (brand) brand.textContent = PROFILE.name;
  document.querySelectorAll("[data-year-name]").forEach((el) => (el.textContent = `© ${new Date().getFullYear()} ${PROFILE.name}`));
})();
