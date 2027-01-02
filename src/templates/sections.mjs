import {
  escapeHtml,
  icon,
  isVideoMedia,
  renderBadgeIcons,
  renderImage,
  renderMedia,
  renderNewTabHint,
} from "./html.mjs";

export function renderExternalButton(href, label, extraClass = "") {
  const cls = ["try-app-button", extraClass].filter(Boolean).join(" ");
  return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="${cls}">
  <span>${escapeHtml(label)}</span>
  ${renderNewTabHint(10)}
</a>`;
}

export function renderProjectHeader(project) {
  const cta = project.tryApp
    ? `<a href="${escapeHtml(project.tryApp.href)}" target="_blank" rel="noopener noreferrer" class="try-app-button">${escapeHtml(project.tryApp.label)}</a>`
    : "";

  return `<section class="project-header">
  <h1>${escapeHtml(project.title)}</h1>
  <p class="project-header-description">${escapeHtml(project.description)}</p>
  ${cta}
  <div class="project-hero-media">
    ${renderImage(project.heroImage, project.heroImageAlt, {
      className: "project-hero-img",
      sizes: "(max-width: 1435px) calc(100vw - 62px), 1373px",
      eager: true,
      fetchPriority: "high",
    })}
  </div>
</section>`;
}

export function renderAboutProject(about) {
  const platformsHtml = about.platforms
    .map((p) =>
      p.href
        ? `<a href="${escapeHtml(p.href)}" target="_blank" rel="noopener noreferrer" class="platform-link">${escapeHtml(p.label)}</a>`
        : escapeHtml(p.label)
    )
    .join(", ");

  const thirdItems = about.screens
    ? `<li><strong>Final screens designed:</strong> ${escapeHtml(about.screens)}</li>`
    : (about.repos || [])
        .map(
          (r) =>
            `<li><strong>GitHub:</strong> <a href="${escapeHtml(r.href)}" target="_blank" rel="noopener noreferrer" class="platform-link">${escapeHtml(r.label)}</a></li>`
        )
        .join("\n    ");

  return `<section class="project-section">
  <h2>About project</h2>
  <ul class="dash-list about-project-list">
    <li><strong>Project duration:</strong> ${escapeHtml(about.duration)}</li>
    <li><strong>Platform:</strong> ${platformsHtml}</li>
    ${thirdItems}
  </ul>
  <ul class="dash-list about-project-role-list">
    <li><strong>My role:</strong> ${escapeHtml(about.role)}</li>
    <li><strong>My direct contribution:</strong> ${escapeHtml(about.contribution)}</li>
  </ul>
</section>`;
}

export function renderTextSection(title, paragraphs) {
  const body = paragraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("\n  ");

  return `<section class="project-section">
  <h2>${escapeHtml(title)}</h2>
  <div class="prose">
    ${body}
  </div>
</section>`;
}

function renderRichItem(item) {
  if (typeof item === "string") {
    return escapeHtml(item);
  }
  if (item.html) {
    return item.html;
  }
  const parts = [];
  if (item.code) {
    parts.push(`<code>${escapeHtml(item.code)}</code>`);
    if (item.text) parts.push(` &ndash; ${escapeHtml(item.text)}`);
  } else if (item.href) {
    parts.push(
      `<a href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer" class="platform-link">${escapeHtml(item.label)}</a>`
    );
  } else {
    if (item.lead) parts.push(`<strong>${escapeHtml(item.lead)}</strong>`);
    if (item.text) parts.push(escapeHtml(item.text));
  }
  if (item.subItems?.length) {
    const nested = item.subItems
      .map((sub) => `<li>${renderRichItem(sub)}</li>`)
      .join("");
    parts.push(`<ul class="dash-list nested-list">${nested}</ul>`);
  }
  return parts.join("");
}

export function renderBulletSection(title, items, { grouped = false } = {}) {
  if (grouped) {
    const blocks = items
      .map(
        (group) => `<h3 class="subsection-heading">${escapeHtml(group.subheading)}</h3>
  <ul class="dash-list">
    ${group.items.map((it) => `<li>${renderRichItem(it)}</li>`).join("\n    ")}
  </ul>`
      )
      .join("\n  ");
    return `<section class="project-section">
  <h2>${escapeHtml(title)}</h2>
  ${blocks}
</section>`;
  }

  return `<section class="project-section">
  <h2>${escapeHtml(title)}</h2>
  <ul class="dash-list">
    ${items.map((it) => `<li>${renderRichItem(it)}</li>`).join("\n    ")}
  </ul>
</section>`;
}

export function renderTwoColRequirements(title, colOne, colTwo) {
  const renderCol = (list) =>
    `<ul class="dash-list">
      ${list
        .map((it) => {
          if (typeof it === "string") return `<li>${escapeHtml(it)}</li>`;
          const nested = it.subItems
            ? `<ul class="dot-list">${it.subItems.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>`
            : "";
          return `<li>${escapeHtml(it.text)}${nested}</li>`;
        })
        .join("\n      ")}
    </ul>`;

  return `<section class="project-section">
  <h2>${escapeHtml(title)}</h2>
  <div class="requirements-grid">
    ${renderCol(colOne)}
    ${renderCol(colTwo)}
  </div>
</section>`;
}

function renderZoomableMedia(slug, alt, mediaOpts) {
  const zoomBtn = `<button type="button" class="media-zoom-btn" aria-label="View ${escapeHtml(alt)} larger">
      ${renderMedia(slug, alt, mediaOpts)}
    </button>`;
  if (!isVideoMedia(slug)) return zoomBtn;
  return `<div class="video-frame">
    ${zoomBtn}
    <button type="button" class="video-toggle-btn" data-video-toggle aria-pressed="false" aria-label="Pause video: ${escapeHtml(alt)}">Pause</button>
  </div>`;
}

export function renderMediaSection(
  title,
  { paragraphs = [], media, alt, mobile = false, groupId }
) {
  const prose = paragraphs.length
    ? `<div class="prose">${paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}</div>`
    : "";
  const mediaCls = mobile
    ? "zoomable-media mobile-centered-media"
    : "zoomable-media";

  return `<section class="project-section">
  <h2>${escapeHtml(title)}</h2>
  ${prose}
  <div class="media-frame${mobile ? " is-mobile-frame" : ""}">
    ${renderZoomableMedia(media, alt, {
      className: mediaCls,
      sizes: mobile ? "277px" : "(max-width: 800px) calc(100vw - 32px), 738px",
      lightboxGroup: groupId || `single-${media}`,
    })}
  </div>
</section>`;
}

export function renderMultiMediaSection(title, items) {
  const blocks = items
    .map(
      (item) => `<div class="multi-media-item">
    <p>${escapeHtml(item.paragraph)}</p>
    <div class="media-frame">
      ${renderZoomableMedia(item.media, item.alt, {
        className: "zoomable-media",
        sizes: "(max-width: 800px) calc(100vw - 32px), 738px",
        lightboxGroup: `single-${item.media}`,
      })}
    </div>
  </div>`
    )
    .join("\n  ");

  return `<section class="project-section">
  <h2>${escapeHtml(title)}</h2>
  ${blocks}
</section>`;
}

export function renderSideBySideSection(title, { paragraph, media, alt }) {
  const paras = Array.isArray(paragraph) ? paragraph : [paragraph];
  return `<section class="project-section project-section-row">
  <div class="row-copy">
    <h2>${escapeHtml(title)}</h2>
    <div class="prose">
      ${paras.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
    </div>
  </div>
  <div class="row-media">
    ${renderZoomableMedia(media, alt, {
      className: "zoomable-media prototype-media",
      sizes: "(max-width: 500px) 320px, 229px",
      lightboxGroup: `single-${media}`,
    })}
  </div>
</section>`;
}

export function renderGallerySection(
  title,
  { paragraph = "", images, variant = "mobile", groupId }
) {
  const isWeb = variant === "web";
  const paras = Array.isArray(paragraph)
    ? paragraph
    : paragraph
      ? [paragraph]
      : [];
  const prose = paras.length
    ? `<div class="prose gallery-prose">${paras.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}</div>`
    : "";

  const cards = images
    .map(
      (img, index) => `<button type="button" class="gallery-slide-btn ${isWeb ? "is-web" : "is-mobile"}" aria-label="View ${escapeHtml(img.alt)} larger">
      ${renderImage(img.slug, img.alt, {
        className: isWeb
          ? "gallery-image gallery-image-web zoomable-media"
          : "gallery-image gallery-image-mobile zoomable-media",
        sizes: isWeb ? "400px" : "216px",
        lightboxGroup: groupId,
        lightboxIndex: index,
      })}
    </button>`
    )
    .join("\n      ");

  return `<section class="project-section gallery-section">
  <div class="gallery-header">
    <h2>${escapeHtml(title)}</h2>
    ${prose}
  </div>
  <scroll-carousel class="carousel gallery-carousel ${isWeb ? "is-web" : "is-mobile"}">
    <button type="button" class="carousel-btn carousel-prev" data-carousel-prev aria-label="Previous screenshot in ${escapeHtml(title)}" hidden>
      ${icon("icon-arrow-left", { className: "arrow-icon", width: 14, height: 22 })}
    </button>
    <div class="carousel-track gallery-track" data-carousel-track>
      ${cards}
    </div>
    <button type="button" class="carousel-btn carousel-next" data-carousel-next aria-label="Next screenshot in ${escapeHtml(title)}" hidden>
      ${icon("icon-arrow-right", { className: "arrow-icon", width: 14, height: 22 })}
    </button>
  </scroll-carousel>
</section>`;
}

export function renderYouTubeSection(title, { videoId, label }) {
  const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
  const thumbUrl = `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;

  return `<section class="project-section">
  <h2>${escapeHtml(title)}</h2>
  <youtube-facade class="youtube-facade" data-video-id="${escapeHtml(videoId)}" data-title="${escapeHtml(label)}">
    <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="youtube-facade-link" aria-label="Play video: ${escapeHtml(label)}">
      <img src="${thumbUrl}" alt="${escapeHtml(label)}" width="480" height="360" loading="lazy" decoding="async" class="youtube-facade-thumb">
      <span class="youtube-play-btn" aria-hidden="true">
        <span class="youtube-play-triangle"></span>
      </span>
    </a>
  </youtube-facade>
</section>`;
}

export function renderProjectsCarousel(
  title,
  projects,
  { variant = "design", spacedTop = false, subtitle = "" } = {}
) {
  const isCoding = variant === "coding" || variant === "more-coding";
  const isMoreCoding = variant === "more-coding";

  const cards = projects
    .map((p, idx) => {
      const imgSlug = isMoreCoding ? p.moreImage : p.cardImage;
      const imgSizes = isMoreCoding
        ? "(max-width: 500px) 354px, (max-width: 900px) 441px, 674px"
        : isCoding
          ? "(max-width: 500px) 354px, 441px"
          : "354px";

      return `<a href="${p.href}" class="project-card ${isMoreCoding ? "is-more-coding" : isCoding ? "is-coding" : "is-design"}">
        <div class="project-card-media" aria-hidden="true">
          ${renderImage(imgSlug, p.cardImageAlt, {
            className: "project-card-img",
            sizes: imgSizes,
            eager: variant === "coding" && idx < 3,
          })}
        </div>
        <div class="project-card-meta">
          <h3 class="project-card-title">${escapeHtml(p.title)}</h3>
          <div class="project-card-footer">
            <p class="project-card-desc">${escapeHtml(p.description)}</p>
            <div class="project-card-badges">${renderBadgeIcons(p.badges)}</div>
          </div>
        </div>
      </a>`;
    })
    .join("\n      ");

  const subtitleHtml = subtitle
    ? `\n  <p class="section-subtitle">${escapeHtml(subtitle)}</p>`
    : "";

  const itemLabel = isCoding ? "coding project" : "design project";

  return `<section class="projects-carousel-section${spacedTop ? " has-top-space" : ""}">
  <h2 class="section-heading">${escapeHtml(title)}</h2>${subtitleHtml}
  <scroll-carousel class="carousel projects-carousel ${isCoding ? "is-coding" : "is-design"}">
    <button type="button" class="carousel-btn carousel-prev" data-carousel-prev aria-label="Previous ${itemLabel}" hidden>
      ${icon("icon-arrow-left", { className: "arrow-icon", width: 14, height: 22 })}
    </button>
    <div class="carousel-track projects-track" data-carousel-track>
      ${cards}
    </div>
    <button type="button" class="carousel-btn carousel-next" data-carousel-next aria-label="Next ${itemLabel}" hidden>
      ${icon("icon-arrow-right", { className: "arrow-icon", width: 14, height: 22 })}
    </button>
  </scroll-carousel>
</section>`;
}
