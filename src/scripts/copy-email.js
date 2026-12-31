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
