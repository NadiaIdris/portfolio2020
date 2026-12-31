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
