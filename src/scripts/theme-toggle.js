import { BaseElement } from "./dom.js";

const DARK_QUERY = "(prefers-color-scheme: dark)";

class ThemeToggle extends BaseElement {
  connectedCallback() {
    this.switchBtn = this.query("button");
    if (!this.switchBtn) return;

    const rootDataset = document.documentElement.dataset;
    this.darkMediaQuery = matchMedia(DARK_QUERY);
    this.sync();
    const listenerOptions = this.connectListeners();

    this.switchBtn.addEventListener(
      "click",
      () => {
        const nextTheme = this.isDark() ? "light" : "dark";
        rootDataset.theme = nextTheme;
        try {
          localStorage.setItem("theme", nextTheme);
        } catch {}
        this.sync();
        this.notify(nextTheme);
      },
      listenerOptions
    );

    this.darkMediaQuery.addEventListener(
      "change",
      () => {
        if (!rootDataset.theme) {
          this.sync();
          this.notify(this.isDark() ? "dark" : "light");
        }
      },
      listenerOptions
    );
  }

  isDark() {
    const explicitTheme = document.documentElement.dataset.theme;
    return explicitTheme ? explicitTheme === "dark" : this.darkMediaQuery.matches;
  }

  sync() {
    this.switchBtn.setAttribute("aria-checked", String(this.isDark()));
  }

  notify(theme) {
    this.dispatchEvent(new CustomEvent("themechange", { bubbles: true, detail: { theme } }));
  }
}

customElements.define("theme-toggle", ThemeToggle);
