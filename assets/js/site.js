document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const currentPath = window.location.pathname.replace(/\/+$/, "");
  document.querySelectorAll("[data-nav-link]").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) {
      return;
    }

    const resolved = new URL(href, window.location.href);
    const linkPath = resolved.pathname.replace(/\/+$/, "");

    if (currentPath === linkPath) {
      link.classList.add("active");
    }
  });
});
