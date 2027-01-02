import { createHash } from "node:crypto";
import { HOME } from "../content/home.mjs";
import { SITE } from "../content/site.mjs";
import { escapeHtml, icon, renderNewTabHint } from "./html.mjs";
import { renderNavbar } from "./navbar.mjs";
import { renderFooter } from "./footer.mjs";

const INIT_SCRIPT =
  `(()=>{try{const d=document.documentElement;const t=localStorage.getItem("theme");if(t==="dark"||t==="light")d.dataset.theme=t;if(!sessionStorage.getItem("logoAnimated")){d.dataset.logoIntro="1";sessionStorage.setItem("logoAnimated","1");}}catch{}})();`;

const INIT_SCRIPT_HASH = createHash("sha256")
  .update(INIT_SCRIPT)
  .digest("base64");

function buildCsp({ hasYoutube = false } = {}) {
  const directives = [
    "default-src 'self'",
    `script-src 'self' 'sha256-${INIT_SCRIPT_HASH}'`,
    "style-src 'self'",
    hasYoutube ? "img-src 'self' https://i.ytimg.com" : "img-src 'self'",
    "media-src 'self'",
    "font-src 'self'",
    hasYoutube ? "frame-src https://www.youtube-nocookie.com" : "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ];
  return directives.join("; ");
}

function renderLightboxDialog() {
  return `<image-lightbox>
  <dialog id="lightbox-dialog" class="lightbox-dialog" closedby="any" aria-label="Media preview">
    <button type="button" class="lightbox-close" data-lightbox-close aria-label="Close preview">
      ${icon("icon-close", { className: "lightbox-close-icon", width: 22, height: 22 })}
    </button>
    <button type="button" class="lightbox-nav lightbox-prev" data-lightbox-prev aria-label="Previous item" hidden>
      ${icon("icon-arrow-left", { className: "arrow-icon", width: 14, height: 22 })}
    </button>
    <div class="lightbox-stage" data-lightbox-stage></div>
    <p class="sr-only" data-lightbox-status aria-live="polite"></p>
    <button type="button" class="lightbox-nav lightbox-next" data-lightbox-next aria-label="Next item" hidden>
      ${icon("icon-arrow-right", { className: "arrow-icon", width: 14, height: 22 })}
    </button>
  </dialog>
</image-lightbox>`;
}

function renderContactStrip() {
  const email = escapeHtml(HOME.contact.email);
  return `<contact-pill class="contact-pill" role="region" aria-label="Get in touch">
  <div class="contact-pill-content" data-pill-content>
    <div class="contact-pill-inner">
      <button type="button" class="contact-pill-dismiss" data-pill-collapse aria-label="Minimize contact bar">
        ${icon("icon-close", { width: 10, height: 10 })}
      </button>
      <div class="contact-pill-main">
        <span class="contact-pill-prompt">Interested in working together?</span>
        <span class="contact-pill-email-row">
          <a href="mailto:${email}" class="contact-strip-email">${email}</a>
          <copy-email data-email="${email}">
            <button type="button" class="contact-strip-copy" aria-label="Copy email address">
              <span data-copy-label aria-live="polite">Copy</span>
            </button>
          </copy-email>
        </span>
      </div>
      <span class="contact-strip-sep" aria-hidden="true">&middot;</span>
      <a href="${SITE.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="contact-strip-btn">
        <span>View my LinkedIn</span>
        ${renderNewTabHint(9)}
      </a>
      <a href="${SITE.githubProfileUrl}" target="_blank" rel="noopener noreferrer" class="contact-strip-btn">
        <span>View my GitHub</span>
        ${renderNewTabHint(9)}
      </a>
    </div>
  </div>
  <button type="button" class="contact-pill-fab" data-pill-expand aria-label="Open contact options" aria-expanded="true" inert>
    <img src="/assets/icons/crocodile.svg" alt="Open contact options" width="38" height="34" class="contact-pill-wave" decoding="async" aria-hidden="true">
  </button>
</contact-pill>`;
}

export function renderLayout({
  title,
  description,
  currentPath,
  content,
  hasLightbox = false,
  hasYoutube = false,
}) {
  const fullTitle = title ? `Nadia Idris - ${title}` : "Nadia Idris";
  const csp = buildCsp({ hasYoutube });

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="description" content="${escapeHtml(description)}">
  <meta http-equiv="Content-Security-Policy" content="${csp}">
  <title>${escapeHtml(fullTitle)}</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="alternate icon" href="/favicon.ico">
  <link rel="preload" href="/assets/fonts/gilroy-600.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/jetbrains-mono-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/styles.css">
  <script>${INIT_SCRIPT}</script>
  <script type="module" src="/assets/scripts/main.js"></script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to content</a>
  ${renderNavbar(currentPath)}
  <main id="main-content" tabindex="-1">
    ${content}
  </main>
  ${renderFooter()}
  ${renderContactStrip()}
  ${hasLightbox ? renderLightboxDialog() : ""}
</body>
</html>
`;
}
