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
        // Ignore storage restrictions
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
