import { BaseElement } from "./dom.js";

class YoutubeFacade extends BaseElement {
  connectedCallback() {
    const link = this.query("a");
    if (!link) return;

    link.addEventListener(
      "click",
      (event) => {
        event.preventDefault();
        const { videoId, title } = this.dataset;
        if (!videoId) return;

        const iframe = Object.assign(document.createElement("iframe"), {
          src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`,
          title: title || "YouTube video player",
          allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
          allowFullscreen: true,
          referrerPolicy: "strict-origin-when-cross-origin",
        });
        this.replaceChildren(iframe);
        iframe.focus();
      },
      this.connectListeners()
    );
  }
}

customElements.define("youtube-facade", YoutubeFacade);
