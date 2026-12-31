import { SITE } from "../content/site.mjs";
import { escapeHtml, icon } from "./html.mjs";

export function renderFooter() {
  const year = new Date().getFullYear();
  const socialLinks = SITE.socials
    .map(
      ({ href, label, iconId }) =>
        `<a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}">${icon(iconId, { className: "footer-social-icon", width: 24, height: 24 })}</a>`
    )
    .join("\n      ");

  return `<footer class="site-footer" id="footer">
  <p>
    This website was designed and built by Nadia Idris.
  </p>
  <p class="footer-colophon">
    It has zero npm dependencies and runs on plain HTML, modern CSS, and ~3 KB (gzipped) of vanilla JavaScript.
    <a href="${SITE.repoUrl}" target="_blank" rel="noopener noreferrer">View the source</a>.
  </p>
  <p class="footer-copyright">&copy; ${year} Nadia Idris</p>
  <div class="footer-icons">
    ${socialLinks}
  </div>
</footer>`;
}
