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
