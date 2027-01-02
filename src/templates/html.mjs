import { MEDIA } from "../content/media-manifest.mjs";

const ESCAPE_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ESCAPE_MAP[ch]);
}

export function icon(id, { className = "", width, height, label } = {}) {
  const cls = className ? ` class="${escapeHtml(className)}"` : "";
  const w = width ? ` width="${width}"` : "";
  const h = height ? ` height="${height}"` : "";
  const a11y = label
    ? ` role="img" aria-label="${escapeHtml(label)}"`
    : ' aria-hidden="true"';
  return `<svg${cls}${w}${h}${a11y} focusable="false"><use href="/assets/icons/sprite.svg#${escapeHtml(id)}"></use></svg>`;
}

export function renderNewTabHint(size = 10) {
  return `${icon("icon-new-window", { className: "new-window-icon", width: size, height: size })}\n  <span class="sr-only"> (opens in a new tab)</span>`;
}

export function renderImage(
  slug,
  alt,
  {
    className = "",
    sizes = "100vw",
    eager = false,
    fetchPriority = "",
    lightboxGroup = "",
    lightboxIndex = null,
  } = {}
) {
  const entry = MEDIA[slug];
  if (!entry || entry.type !== "image") {
    throw new Error(`Missing image in media manifest: "${slug}"`);
  }

  const srcset =
    entry.variants.length > 1
      ? ` srcset="${entry.variants
          .map((v) => `${v.src} ${v.w}w`)
          .join(", ")}" sizes="${escapeHtml(sizes)}"`
      : "";
  const cls = className ? ` class="${escapeHtml(className)}"` : "";
  const loading = eager ? "" : ' loading="lazy"';
  const fp = fetchPriority ? ` fetchpriority="${escapeHtml(fetchPriority)}"` : "";
  const lbAttrs = lightboxGroup
    ? ` data-lightbox-src="${entry.src}" data-lightbox-type="image" data-lightbox-group="${escapeHtml(lightboxGroup)}"${
        lightboxIndex !== null ? ` data-lightbox-index="${lightboxIndex}"` : ""
      }`
    : "";

  return `<img src="${entry.src}"${srcset} alt="${escapeHtml(alt)}" width="${entry.width}" height="${entry.height}"${cls}${loading} decoding="async"${fp}${lbAttrs}>`;
}

export function renderVideo(
  slug,
  alt,
  { className = "", lightboxGroup = "", autoplay = true } = {}
) {
  const entry = MEDIA[slug];
  if (!entry || entry.type !== "video") {
    throw new Error(`Missing video in media manifest: "${slug}"`);
  }

  const cls = className ? ` class="${escapeHtml(className)}"` : "";
  const playAttrs = autoplay ? " autoplay loop muted playsinline" : " loop muted playsinline controls";
  const lbAttrs = lightboxGroup
    ? ` data-lightbox-src="${entry.mp4}" data-lightbox-webm="${entry.webm}" data-lightbox-poster="${entry.poster}" data-lightbox-type="video" data-lightbox-alt="${escapeHtml(alt)}" data-lightbox-group="${escapeHtml(lightboxGroup)}"`
    : "";

  return `<video${cls} width="${entry.width}" height="${entry.height}" poster="${entry.poster}" preload="none"${playAttrs} tabindex="-1" aria-label="${escapeHtml(alt)}"${lbAttrs}>
  <source src="${entry.webm}" type="video/webm">
  <source src="${entry.mp4}" type="video/mp4">
</video>`;
}

export function isVideoMedia(slug) {
  return MEDIA[slug]?.type === "video";
}

export function renderMedia(slug, alt, opts = {}) {
  const entry = MEDIA[slug];
  if (!entry) {
    throw new Error(`Missing media in manifest: "${slug}"`);
  }
  return entry.type === "video"
    ? renderVideo(slug, alt, opts)
    : renderImage(slug, alt, opts);
}

export function renderBadgeIcons(badges = []) {
  return badges
    .map(({ id, label }) =>
      icon(id, { className: "tech-badge", width: 34, height: 34, label })
    )
    .join("");
}
