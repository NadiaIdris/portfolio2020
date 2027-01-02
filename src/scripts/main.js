import { reducedMotionQuery } from "./dom.js";
import "./theme-toggle.js";
import "./scroll-carousel.js";
import "./image-lightbox.js";
import "./youtube-facade.js";
import "./copy-email.js";
import "./contact-pill.js";

// Progressive hover & keyboard-focus enhancement for native Popover nav dropdowns.
for (const wrapper of document.querySelectorAll(".nav-dropdown-wrapper")) {
  const trigger = wrapper.querySelector("[popovertarget]");
  const popover = trigger && document.getElementById(trigger.getAttribute("popovertarget"));
  if (!trigger || !popover) continue;

  let closeTimer = 0;
  const isOpen = () => popover.matches(":popover-open");
  const openOnHover = (event) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closeTimer);
    if (!isOpen()) popover.showPopover();
  };
  const scheduleClose = (event) => {
    if (event.pointerType !== "mouse") return;
    closeTimer = setTimeout(() => {
      if (isOpen()) popover.hidePopover();
    }, 120);
  };

  for (const target of [trigger, popover]) {
    target.addEventListener("pointerenter", openOnHover);
    target.addEventListener("pointerleave", scheduleClose);
  }
  wrapper.addEventListener("focusout", (event) => {
    if (!isOpen() || !event.relatedTarget) return;
    if (!wrapper.contains(event.relatedTarget)) popover.hidePopover();
  });
  popover.addEventListener("toggle", (event) => {
    trigger.setAttribute("aria-expanded", String(event.newState === "open"));
  });
}

const rootDataset = document.documentElement.dataset;
const logoLink = document.querySelector(".logo-link");
const logoDots = logoLink ? [...logoLink.querySelectorAll(".logo-dot")] : [];
if (logoLink && logoDots.length) {
  const replayLogoBounce = ({ restart = false } = {}) => {
    if (reducedMotionQuery.matches) return;
    if (restart) {
      delete rootDataset.logoIntro;
      for (const dot of logoDots) dot.classList.remove("is-bouncing");
    } else if (rootDataset.logoIntro) {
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
      delete rootDataset.logoIntro;
    });
  }
  logoLink.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") replayLogoBounce();
  });
  document.addEventListener("themechange", () => replayLogoBounce({ restart: true }));
}

// Keep keyboard-focused demo videos/images fully visible between sticky header and contact pill.
const HEADER_CLEARANCE = 80;
const BOTTOM_CLEARANCE = 84;
document.addEventListener("focusin", (event) => {
  const focusedBtn = event.target.closest?.(".media-zoom-btn, .video-toggle-btn");
  if (!focusedBtn) return;
  requestAnimationFrame(() => {
    if (document.activeElement !== focusedBtn || !focusedBtn.matches(":focus-visible")) return;
    const frame = focusedBtn.closest(".video-frame, .media-frame, .row-media") || focusedBtn;
    const bounds = frame.getBoundingClientRect();
    if (bounds.top < HEADER_CLEARANCE || bounds.bottom > innerHeight - BOTTOM_CLEARANCE) {
      const fitsViewport = bounds.height <= innerHeight - HEADER_CLEARANCE - BOTTOM_CLEARANCE;
      frame.scrollIntoView({
        block: fitsViewport ? "center" : "start",
        behavior: reducedMotionQuery.matches ? "auto" : "smooth",
      });
    }
  });
});

// Pause offscreen autoplay videos, wire Pause/Play controls, and respect prefers-reduced-motion.
const videos = [...document.querySelectorAll("video[autoplay]")];
if (videos.length) {
  const setVideoPaused = (video, toggleBtn, paused) => {
    if (paused) {
      video.dataset.userPaused = "1";
      video.pause();
    } else {
      delete video.dataset.userPaused;
      video.play().catch(() => {});
    }
    if (!toggleBtn) return;
    const action = paused ? "Play" : "Pause";
    toggleBtn.textContent = action;
    toggleBtn.setAttribute("aria-pressed", String(paused));
    toggleBtn.setAttribute("aria-label", `${action} video: ${video.getAttribute("aria-label") || "demo"}`);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target: video } of entries) {
        if (isIntersecting && !video.dataset.userPaused) video.play().catch(() => {});
        else video.pause();
      }
    },
    { threshold: 0.1 }
  );

  for (const video of videos) {
    const toggleBtn = video.closest(".video-frame")?.querySelector("[data-video-toggle]");
    if (reducedMotionQuery.matches) {
      video.removeAttribute("autoplay");
      setVideoPaused(video, toggleBtn, true);
    }
    toggleBtn?.addEventListener("click", () => {
      setVideoPaused(video, toggleBtn, !video.dataset.userPaused);
    });
    observer.observe(video);
  }
}
