export const reducedMotionQuery = matchMedia("(prefers-reduced-motion: reduce)");

export class BaseElement extends HTMLElement {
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
