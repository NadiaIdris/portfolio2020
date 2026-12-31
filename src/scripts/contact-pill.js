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
