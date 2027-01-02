import { BaseElement, reducedMotionQuery } from "./dom.js";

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
