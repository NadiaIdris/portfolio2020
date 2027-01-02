import { BaseElement } from "./dom.js";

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
