import { BaseElement, reducedMotionQuery } from "./dom.js";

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
