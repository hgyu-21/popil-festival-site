const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle?.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.querySelectorAll("a").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    menuToggle?.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    const target = href ? document.querySelector(href) : null;
    if (!href) return;
    event.preventDefault();
    if (window.innerWidth >= 901) {
      const targetY = Number(link.dataset.desktopTarget);
      if (targetY) {
        window.scrollTo({ top: targetY, behavior: "smooth" });
        history.replaceState(null, "", href);
        return;
      }
    }
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (history.replaceState) history.replaceState(null, "", href);
    nav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".faq details").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll(".faq details").forEach((other) => {
      if (other !== item) other.open = false;
    });

    const mobileNavToggle = document.querySelector(".mobile-nav-toggle");
    const mobileNavPanel = document.querySelector(".mobile-nav-panel");

    mobileNavToggle?.addEventListener("click", () => {
      const open = mobileNavToggle.getAttribute("aria-expanded") === "true";
      mobileNavToggle.setAttribute("aria-expanded", String(!open));
      mobileNavPanel?.classList.toggle("open", !open);
    });

    mobileNavPanel?.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", (event) => {
        const target = document.querySelector(link.getAttribute("href"));
        if (!target) return;
        event.preventEvent?.();
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        mobileNavToggle?.setAttribute("aria-expanded", "false");
        mobileNavPanel.classList.remove("open");
      });
    });
  });
});

const trackedSections = [...document.querySelectorAll("main > section[id], footer[id]")];
let scrollTicking = false;

window.addEventListener("scroll", () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const current = trackedSections
      .filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.4)
      .pop();
    const activeId = current?.id;
    nav?.querySelectorAll("a").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
    scrollTicking = false;
  });
}, { passive: true });
