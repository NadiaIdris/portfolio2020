import { BaseElement } from "./dom.js";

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
