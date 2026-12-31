import "./theme-toggle.js";
import "./scroll-carousel.js";
import "./image-lightbox.js";
import "./youtube-facade.js";
import "./copy-email.js";
import "./contact-pill.js";

// Progressive hover enhancement for native Popover nav dropdowns (desktop mouse only).
// Click, touch, Esc, and outside-click work natively via HTML popovertarget with 0 JS.
for (const wrapper of document.querySelectorAll(".nav-dropdown-wrapper")) {
  const trigger = wrapper.querySelector("[popovertarget]");
  const popover = trigger && document.getElementById(trigger.getAttribute("popovertarget"));
  if (!trigger || !popover) continue;

  let closeTimer = 0;
  const open = (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(closeTimer);
    if (!popover.matches(":popover-open")) popover.showPopover();
  };
  const scheduleClose = (e) => {
    if (e.pointerType !== "mouse") return;
    closeTimer = setTimeout(() => {
      if (popover.matches(":popover-open")) popover.hidePopover();
    }, 120);
  };

  trigger.addEventListener("pointerenter", open);
  trigger.addEventListener("pointerleave", scheduleClose);
  popover.addEventListener("pointerenter", open);
  popover.addEventListener("pointerleave", scheduleClose);
}

const logoLink = document.querySelector(".logo-link");
const logoDots = logoLink ? [...logoLink.querySelectorAll(".logo-dot")] : [];
if (logoLink && logoDots.length) {
  const triggerLogoBounce = ({ restart = false } = {}) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (restart) {
      delete document.documentElement.dataset.logoIntro;
      for (const dot of logoDots) dot.classList.remove("is-bouncing");
    } else if (document.documentElement.dataset.logoIntro) {
      return;
    }
    for (const dot of logoDots) {
      if (getComputedStyle(dot.parentElement).display === "none") continue;
      if (!restart && dot.classList.contains("is-bouncing")) continue;
      if (restart) void dot.getBoundingClientRect();
      dot.classList.add("is-bouncing");
    }
  };

  for (const dot of logoDots) {
    dot.addEventListener("animationend", () => {
      dot.classList.remove("is-bouncing");
      delete document.documentElement.dataset.logoIntro;
    });
  }

  logoLink.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse") return;
    triggerLogoBounce();
  });

  document.addEventListener("themechange", () => {
    triggerLogoBounce({ restart: true });
  });
}

// Pause offscreen autoplay videos (and respect prefers-reduced-motion).
const videos = [...document.querySelectorAll("video[autoplay]")];
if (videos.length) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    for (const v of videos) {
      v.removeAttribute("autoplay");
      v.controls = true;
      v.pause();
    }
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.play().catch(() => {});
          } else {
            entry.target.pause();
          }
        }
      },
      { threshold: 0.1 }
    );
    for (const v of videos) observer.observe(v);
  }
}
