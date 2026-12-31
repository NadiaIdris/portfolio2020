class YoutubeFacade extends HTMLElement {
  connectedCallback() {
    this.link = this.querySelector("a");
    if (!this.link) return;

    this.onActivate = (event) => {
      event.preventDefault();
      const videoId = this.dataset.videoId;
      if (!videoId) return;

      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
      iframe.title = this.dataset.title || "YouTube video player";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";

      this.replaceChildren(iframe);
    };

    this.link.addEventListener("click", this.onActivate);
  }

  disconnectedCallback() {
    this.link?.removeEventListener("click", this.onActivate);
  }
}

customElements.define("youtube-facade", YoutubeFacade);
