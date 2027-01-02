const reducedMotionQuery = matchMedia("(prefers-reduced-motion: reduce)");
class BaseElement extends HTMLElement {
query(selector) {
return this.querySelector(selector);
}
connectListeners() {
this.listenerController?.abort();
this.listenerController = new AbortController();
return { signal: this.listenerController.signal };
}
disconnectedCallback() {
this.listenerController?.abort();
}
}
const DARK_QUERY = "(prefers-color-scheme: dark)";
class ThemeToggle extends BaseElement {
connectedCallback() {
this.switchBtn = this.query("button");
if (!this.switchBtn) return;
const rootDataset = document.documentElement.dataset;
this.darkMediaQuery = matchMedia(DARK_QUERY);
this.sync();
const listenerOptions = this.connectListeners();
this.switchBtn.addEventListener(
"click",
() => {
const nextTheme = this.isDark() ? "light" : "dark";
rootDataset.theme = nextTheme;
try {
localStorage.setItem("theme", nextTheme);
} catch {}
this.sync();
this.notify(nextTheme);
},
listenerOptions
);
this.darkMediaQuery.addEventListener(
"change",
() => {
if (!rootDataset.theme) {
this.sync();
this.notify(this.isDark() ? "dark" : "light");
}
},
listenerOptions
);
}
isDark() {
const explicitTheme = document.documentElement.dataset.theme;
return explicitTheme ? explicitTheme === "dark" : this.darkMediaQuery.matches;
}
sync() {
this.switchBtn.setAttribute("aria-checked", String(this.isDark()));
}
notify(theme) {
this.dispatchEvent(new CustomEvent("themechange", { bubbles: true, detail: { theme } }));
}
}
customElements.define("theme-toggle", ThemeToggle);
class ScrollCarousel extends BaseElement {
connectedCallback() {
this.track = this.query("[data-carousel-track]");
this.prevBtn = this.query("[data-carousel-prev]");
this.nextBtn = this.query("[data-carousel-next]");
if (![this.track, this.prevBtn, this.nextBtn].every(Boolean)) return;
if (this.track.children.length < 2) return;
const firstSlide = this.track.firstElementChild;
const lastSlide = this.track.lastElementChild;
const listenerOptions = this.connectListeners();
this.prevBtn.addEventListener("click", () => this.slide(-1), listenerOptions);
this.nextBtn.addEventListener("click", () => this.slide(1), listenerOptions);
const updateArrowVisibility = (btn, fallbackBtn, shouldHide) => {
if (shouldHide && document.activeElement === btn) {
(!fallbackBtn.hidden ? fallbackBtn : this.track.querySelector("a, button"))?.focus();
}
btn.hidden = shouldHide;
};
this.observer?.disconnect();
this.observer = new IntersectionObserver(
(entries) => {
for (const { target, intersectionRatio } of entries) {
const shouldHide = intersectionRatio >= 0.95;
if (target === firstSlide) updateArrowVisibility(this.prevBtn, this.nextBtn, shouldHide);
if (target === lastSlide) updateArrowVisibility(this.nextBtn, this.prevBtn, shouldHide);
}
},
{ root: this.track, threshold: [0, 0.95, 1] }
);
this.observer.observe(firstSlide);
this.observer.observe(lastSlide);
}
disconnectedCallback() {
super.disconnectedCallback();
this.observer?.disconnect();
}
slide(direction) {
const firstSlide = this.track.firstElementChild;
const gap = parseFloat(getComputedStyle(this.track).columnGap) || 25;
const step = firstSlide ? firstSlide.getBoundingClientRect().width + gap : this.track.clientWidth * 0.8;
const behavior = reducedMotionQuery.matches ? "auto" : "smooth";
this.track.scrollBy({ left: direction * step, behavior });
}
}
customElements.define("scroll-carousel", ScrollCarousel);
class ImageLightbox extends BaseElement {
connectedCallback() {
this.dialog = this.query("dialog");
this.stage = this.query("[data-lightbox-stage]");
this.status = this.query("[data-lightbox-status]");
this.closeBtn = this.query("[data-lightbox-close]");
this.prevBtn = this.query("[data-lightbox-prev]");
this.nextBtn = this.query("[data-lightbox-next]");
if (!this.dialog || !this.stage) return;
this.items = [];
this.index = 0;
const listenerOptions = this.connectListeners();
document.addEventListener(
"click",
(event) => {
const trigger = event.target.closest("[data-lightbox-src], .gallery-slide-btn, .media-zoom-btn");
const mediaEl = trigger?.hasAttribute("data-lightbox-src")
? trigger
: trigger?.querySelector("[data-lightbox-src]");
if (!mediaEl) return;
event.preventDefault();
this.openFor(mediaEl);
},
listenerOptions
);
this.closeBtn?.addEventListener("click", () => this.dialog.close(), listenerOptions);
this.prevBtn?.addEventListener("click", () => this.step(-1), listenerOptions);
this.nextBtn?.addEventListener("click", () => this.step(1), listenerOptions);
this.dialog.addEventListener(
"click",
(event) => {
if (event.target === this.dialog || event.target === this.stage) this.dialog.close();
},
listenerOptions
);
this.dialog.addEventListener(
"keydown",
(event) => {
if (!this.dialog.open || this.items.length <= 1) return;
if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
event.preventDefault();
this.step(event.key === "ArrowLeft" ? -1 : 1);
}
},
listenerOptions
);
this.dialog.addEventListener(
"close",
() => {
this.stage.replaceChildren();
if (this.status) this.status.textContent = "";
this.items = [];
this.triggerElement?.focus?.();
this.triggerElement = null;
},
listenerOptions
);
}
openFor(mediaEl) {
this.triggerElement = mediaEl.closest("button") || document.activeElement;
const group = mediaEl.dataset.lightboxGroup;
this.items = group
? [...document.querySelectorAll(`[data-lightbox-group="${CSS.escape(group)}"]`)]
: [mediaEl];
this.index = Math.max(0, this.items.indexOf(mediaEl));
const hasMultiple = this.items.length > 1;
if (this.prevBtn) this.prevBtn.hidden = !hasMultiple;
if (this.nextBtn) this.nextBtn.hidden = !hasMultiple;
if (!this.dialog.open) this.dialog.showModal();
this.renderCurrent();
}
step(delta) {
if (this.items.length <= 1) return;
this.index = (this.index + delta + this.items.length) % this.items.length;
this.renderCurrent();
}
renderCurrent() {
const item = this.items[this.index];
if (!item) return;
const mediaData = item.dataset;
const alt = mediaData.lightboxAlt || item.getAttribute("alt") || "";
if (this.status) {
this.status.textContent =
this.items.length > 1
? `Item ${this.index + 1} of ${this.items.length}${alt ? `: ${alt}` : ""}`
: alt;
}
if (mediaData.lightboxType === "video") {
const video = Object.assign(document.createElement("video"), {
controls: true,
autoplay: !reducedMotionQuery.matches,
loop: true,
muted: true,
playsInline: true,
});
if (mediaData.lightboxPoster) video.poster = mediaData.lightboxPoster;
if (alt) video.setAttribute("aria-label", alt);
for (const [src, type] of [
[mediaData.lightboxWebm, "video/webm"],
[mediaData.lightboxSrc, "video/mp4"],
]) {
if (src) video.append(Object.assign(document.createElement("source"), { src, type }));
}
this.stage.replaceChildren(video);
return;
}
this.stage.replaceChildren(
Object.assign(document.createElement("img"), { src: mediaData.lightboxSrc, alt })
);
}
}
customElements.define("image-lightbox", ImageLightbox);
class YoutubeFacade extends BaseElement {
connectedCallback() {
const link = this.query("a");
if (!link) return;
link.addEventListener(
"click",
(event) => {
event.preventDefault();
const { videoId, title } = this.dataset;
if (!videoId) return;
const iframe = Object.assign(document.createElement("iframe"), {
src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`,
title: title || "YouTube video player",
allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
allowFullscreen: true,
referrerPolicy: "strict-origin-when-cross-origin",
});
this.replaceChildren(iframe);
iframe.focus();
},
this.connectListeners()
);
}
}
customElements.define("youtube-facade", YoutubeFacade);
class CopyEmail extends BaseElement {
connectedCallback() {
const copyBtn = this.query("button");
const label = this.query("[data-copy-label]");
if (!copyBtn || !label) return;
const defaultText = label.textContent;
this.resetTimer = 0;
copyBtn.addEventListener(
"click",
async () => {
const { email } = this.dataset;
if (!email) return;
try {
await navigator.clipboard.writeText(email);
label.textContent = "Copied!";
copyBtn.dataset.copied = "true";
clearTimeout(this.resetTimer);
this.resetTimer = setTimeout(() => {
label.textContent = defaultText;
delete copyBtn.dataset.copied;
}, 2000);
} catch {
location.href = `mailto:${email}`;
}
},
this.connectListeners()
);
}
disconnectedCallback() {
super.disconnectedCallback();
clearTimeout(this.resetTimer);
}
}
customElements.define("copy-email", CopyEmail);
class ContactPill extends BaseElement {
connectedCallback() {
this.content = this.query("[data-pill-content]");
this.collapseBtn = this.query("[data-pill-collapse]");
this.expandBtn = this.query("[data-pill-expand]");
if (![this.content, this.collapseBtn, this.expandBtn].every(Boolean)) return;
const listenerOptions = this.connectListeners();
this.collapseBtn.addEventListener("click", () => this.setCollapsed(true), listenerOptions);
this.expandBtn.addEventListener("click", () => this.setCollapsed(false), listenerOptions);
}
setCollapsed(collapsed) {
this.toggleAttribute("data-collapsed", collapsed);
this.content.inert = collapsed;
this.expandBtn.inert = !collapsed;
this.expandBtn.setAttribute("aria-expanded", String(!collapsed));
if (collapsed) this.expandBtn.focus();
else this.collapseBtn.focus();
}
}
customElements.define("contact-pill", ContactPill);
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
