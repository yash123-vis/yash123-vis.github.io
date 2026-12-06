// Small enhancements; the site works fully without JavaScript.

// 1. Mobile menu toggle
const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("nav-menu");

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
    menu.classList.toggle("is-open", !open);
  });

  // Close the menu after tapping a link
  menu.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      menu.classList.remove("is-open");
    })
  );
}

// 2. Light / dark theme
// The theme is applied by the inline script in <head> before first paint;
// this only wires up the toggle and keeps the button label honest.
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

function readStoredTheme() {
  try {
    return localStorage.getItem("theme");
  } catch (e) {
    return null;
  }
}

function currentTheme() {
  return root.getAttribute("data-theme") || (darkQuery.matches ? "dark" : "light");
}

function labelFor(theme) {
  return theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
}

if (themeToggle) {
  themeToggle.setAttribute("aria-label", labelFor(currentTheme()));

  themeToggle.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    themeToggle.setAttribute("aria-label", labelFor(next));
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* private mode: the choice just will not persist */
    }
  });
}

// Follow the OS setting for visitors who have not picked a theme themselves.
darkQuery.addEventListener("change", (event) => {
  if (readStoredTheme()) return;
  const theme = event.matches ? "dark" : "light";
  root.setAttribute("data-theme", theme);
  if (themeToggle) themeToggle.setAttribute("aria-label", labelFor(theme));
});

// 3. Highlight the nav link for the section on screen
const navLinks = document.querySelectorAll(".nav-links a");
const sections = ["work", "education", "skills", "experience", "volunteering", "research", "about"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) =>
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

// 4. Keep the footer year current
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
