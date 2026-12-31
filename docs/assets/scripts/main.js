const DARK_QUERY = "(prefers-color-scheme: dark)";
class ThemeToggle extends HTMLElement {
connectedCallback() {
this.btn = this.querySelector("button");
if (!this.btn) return;
this.mql = window.matchMedia(DARK_QUERY);
this.sync();
this.onClick = () => {
const next = this.isDark() ? "light" : "dark";
document.documentElement.dataset.theme = next;
try {
localStorage.setItem("theme", next);
} catch {
}
this.sync();
this.notify(next);
};
this.onSystemChange = () => {
if (!document.documentElement.dataset.theme) {
this.sync();
this.notify(this.isDark() ? "dark" : "light");
}
};
this.btn.addEventListener("click", this.onClick);
this.mql.addEventListener("change", this.onSystemChange);
}
disconnectedCallback() {
this.btn?.removeEventListener("click", this.onClick);
this.mql?.removeEventListener("change", this.onSystemChange);
}
isDark() {
const explicit = document.documentElement.dataset.theme;
if (explicit === "dark") return true;
if (explicit === "light") return false;
return this.mql.matches;
}
sync() {
this.btn.setAttribute("aria-checked", String(this.isDark()));
}
notify(theme) {
this.dispatchEvent(new CustomEvent("themechange", { bubbles: true, detail: { theme } }));
}
}
customElements.define("theme-toggle", ThemeToggle);
class ScrollCarousel extends HTMLElement {
connectedCallback() {
this.track = this.querySelector("[data-carousel-track]");
this.prevBtn = this.querySelector("[data-carousel-prev]");
this.nextBtn = this.querySelector("[data-carousel-next]");
if (!this.track || !this.prevBtn || !this.nextBtn) return;
const first = this.track.firstElementChild;
const last = this.track.lastElementChild;
if (!first || !last || first === last) return;
this.onPrev = () => this.slide(-1);
this.onNext = () => this.slide(1);
this.prevBtn.addEventListener("click", this.onPrev);
this.nextBtn.addEventListener("click", this.onNext);
this.observer = new IntersectionObserver(
(entries) => {
for (const entry of entries) {
const fullyVisible = entry.intersectionRatio >= 0.95;
if (entry.target === first) {
this.prevBtn.hidden = fullyVisible;
}
if (entry.target === last) {
this.nextBtn.hidden = fullyVisible;
}
}
},
{ root: this.track, threshold: [0, 0.95, 1] }
);
this.observer.observe(first);
this.observer.observe(last);
}
disconnectedCallback() {
this.prevBtn?.removeEventListener("click", this.onPrev);
this.nextBtn?.removeEventListener("click", this.onNext);
this.observer?.disconnect();
}
slide(direction) {
const first = this.track.firstElementChild;
const gap = parseFloat(getComputedStyle(this.track).columnGap) || 25;
const step = first ? first.getBoundingClientRect().width + gap : this.track.clientWidth * 0.8;
this.track.scrollBy({ left: direction * step, behavior: "smooth" });
}
}
customElements.define("scroll-carousel", ScrollCarousel);
class ImageLightbox extends HTMLElement {
connectedCallback() {
this.dialog = this.querySelector("dialog");
this.stage = this.querySelector("[data-lightbox-stage]");
this.closeBtn = this.querySelector("[data-lightbox-close]");
this.prevBtn = this.querySelector("[data-lightbox-prev]");
this.nextBtn = this.querySelector("[data-lightbox-next]");
if (!this.dialog || !this.stage) return;
this.items = [];
this.index = 0;
this.onDocClick = (event) => {
const target = event.target.closest(
"[data-lightbox-src], .gallery-slide-btn, .media-zoom-btn"
);
if (!target) return;
const mediaEl = target.hasAttribute("data-lightbox-src")
? target
: target.querySelector("[data-lightbox-src]");
if (!mediaEl) return;
event.preventDefault();
this.openFor(mediaEl);
};
this.onCloseClick = () => this.dialog.close();
this.onPrevClick = () => this.step(-1);
this.onNextClick = () => this.step(1);
this.onBackdropClick = (event) => {
if (event.target === this.dialog || event.target === this.stage) {
this.dialog.close();
}
};
this.onKeyDown = (event) => {
if (!this.dialog.open || this.items.length <= 1) return;
if (event.key === "ArrowLeft") {
event.preventDefault();
this.step(-1);
} else if (event.key === "ArrowRight") {
event.preventDefault();
this.step(1);
}
};
this.onDialogClose = () => {
this.stage.replaceChildren();
this.items = [];
};
document.addEventListener("click", this.onDocClick);
this.closeBtn?.addEventListener("click", this.onCloseClick);
this.prevBtn?.addEventListener("click", this.onPrevClick);
this.nextBtn?.addEventListener("click", this.onNextClick);
this.dialog.addEventListener("click", this.onBackdropClick);
this.dialog.addEventListener("keydown", this.onKeyDown);
this.dialog.addEventListener("close", this.onDialogClose);
}
disconnectedCallback() {
document.removeEventListener("click", this.onDocClick);
this.closeBtn?.removeEventListener("click", this.onCloseClick);
this.prevBtn?.removeEventListener("click", this.onPrevClick);
this.nextBtn?.removeEventListener("click", this.onNextClick);
this.dialog?.removeEventListener("click", this.onBackdropClick);
this.dialog?.removeEventListener("keydown", this.onKeyDown);
this.dialog?.removeEventListener("close", this.onDialogClose);
}
openFor(mediaEl) {
const group = mediaEl.dataset.lightboxGroup;
this.items = group
? [...document.querySelectorAll(`[data-lightbox-group="${CSS.escape(group)}"]`)]
: [mediaEl];
this.index = Math.max(0, this.items.indexOf(mediaEl));
const multi = this.items.length > 1;
if (this.prevBtn) this.prevBtn.hidden = !multi;
if (this.nextBtn) this.nextBtn.hidden = !multi;
this.renderCurrent();
this.dialog.showModal();
}
step(delta) {
if (this.items.length <= 1) return;
this.index = (this.index + delta + this.items.length) % this.items.length;
this.renderCurrent();
}
renderCurrent() {
const item = this.items[this.index];
if (!item) return;
if (item.dataset.lightboxType === "video") {
const video = document.createElement("video");
video.controls = true;
video.autoplay = true;
video.loop = true;
video.muted = true;
video.playsInline = true;
if (item.dataset.lightboxPoster) video.poster = item.dataset.lightboxPoster;
if (item.dataset.lightboxAlt) video.setAttribute("aria-label", item.dataset.lightboxAlt);
if (item.dataset.lightboxWebm) {
const srcWebm = document.createElement("source");
srcWebm.src = item.dataset.lightboxWebm;
srcWebm.type = "video/webm";
video.append(srcWebm);
}
const srcMp4 = document.createElement("source");
srcMp4.src = item.dataset.lightboxSrc;
srcMp4.type = "video/mp4";
video.append(srcMp4);
this.stage.replaceChildren(video);
return;
}
const img = document.createElement("img");
img.src = item.dataset.lightboxSrc;
img.alt = item.getAttribute("alt") || "";
this.stage.replaceChildren(img);
}
}
customElements.define("image-lightbox", ImageLightbox);
class YoutubeFacade extends HTMLElement {
connectedCallback() {
this.link = this.querySelector("a");
if (!this.link) return;
this.onActivate = (event) => {
event.preventDefault();
const videoId = this.dataset.videoId;
if (!videoId) return;
const iframe = document.createElement("iframe");
iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
iframe.title = this.dataset.title || "YouTube video player";
iframe.allow =
"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
iframe.allowFullscreen = true;
iframe.referrerPolicy = "strict-origin-when-cross-origin";
this.replaceChildren(iframe);
};
this.link.addEventListener("click", this.onActivate);
}
disconnectedCallback() {
this.link?.removeEventListener("click", this.onActivate);
}
}
customElements.define("youtube-facade", YoutubeFacade);
class CopyEmail extends HTMLElement {
connectedCallback() {
const btn = this.querySelector("button");
const label = this.querySelector("[data-copy-label]");
if (!btn || !label) return;
const fallback = label.textContent;
this.timer = 0;
this.btn = btn;
this.onClick = async () => {
const { email } = this.dataset;
if (!email) return;
try {
await navigator.clipboard.writeText(email);
label.textContent = "Copied!";
btn.dataset.copied = "true";
clearTimeout(this.timer);
this.timer = setTimeout(() => {
label.textContent = fallback;
delete btn.dataset.copied;
}, 2000);
} catch {
location.href = `mailto:${email}`;
}
};
btn.addEventListener("click", this.onClick);
}
disconnectedCallback() {
this.btn?.removeEventListener("click", this.onClick);
clearTimeout(this.timer);
}
}
customElements.define("copy-email", CopyEmail);
class ContactPill extends HTMLElement {
connectedCallback() {
this.content = this.querySelector("[data-pill-content]");
this.collapseBtn = this.querySelector("[data-pill-collapse]");
this.expandBtn = this.querySelector("[data-pill-expand]");
if (!this.content || !this.collapseBtn || !this.expandBtn) return;
this.onCollapse = () => this.setCollapsed(true);
this.onExpand = () => this.setCollapsed(false);
this.collapseBtn.addEventListener("click", this.onCollapse);
this.expandBtn.addEventListener("click", this.onExpand);
}
disconnectedCallback() {
this.collapseBtn?.removeEventListener("click", this.onCollapse);
this.expandBtn?.removeEventListener("click", this.onExpand);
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
