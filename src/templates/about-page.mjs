import { ABOUT } from "../content/about.mjs";
import { SITE } from "../content/site.mjs";
import { escapeHtml } from "./html.mjs";
import { renderExternalButton } from "./sections.mjs";

function renderSkillList(items) {
  return `<ul class="about-dash-list">
    ${items
      .map((item) => {
        if (item.html) return `<li>${item.html}</li>`;
        if (item.lead && item.text) {
          return `<li><strong>${escapeHtml(item.lead)}</strong>${escapeHtml(item.text)}</li>`;
        }
        if (item.lead) return `<li><strong>${escapeHtml(item.lead)}</strong></li>`;
        return `<li>${escapeHtml(item)}</li>`;
      })
      .join("\n    ")}
  </ul>`;
}

export function renderAboutPage() {
  const facts = ABOUT.facts
    .map(
      ({ label, value }) =>
        `<li class="about-fact"><strong>${escapeHtml(label)}:</strong> <span>${escapeHtml(value)}</span></li>`
    )
    .join("\n        ");

  const bio = ABOUT.bio.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n      ");

  const articles = ABOUT.articles
    .map(
      ({ title, href }) =>
        `<li><a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="about-link">${escapeHtml(title)}</a></li>`
    )
    .join("\n        ");

  return `<section class="hero-banner about-banner">
  <h1 class="hero-title about-title">${escapeHtml(ABOUT.headline)}</h1>
  <div class="hero-actions-mobile-only">
    ${renderExternalButton(SITE.linkedinUrl, "View my LinkedIn profile")}
    ${renderExternalButton(SITE.githubProfileUrl, "View my GitHub page")}
  </div>
</section>

<div class="about-grid">
  <section class="about-card about-card-intro">
    <div class="about-intro-header">
      <div class="about-portrait">
        <img
          src="${ABOUT.portrait.src}"
          alt="${escapeHtml(ABOUT.portrait.alt)}"
          width="${ABOUT.portrait.width}"
          height="${ABOUT.portrait.height}"
          class="about-portrait-img"
          decoding="async"
          fetchpriority="high"
        >
      </div>
      <div class="about-intro-meta">
        <h2>${escapeHtml(ABOUT.name)}</h2>
        <ul class="about-facts">
          ${facts}
        </ul>
      </div>
    </div>
    <div class="about-prose">
      ${bio}
    </div>
  </section>

  <section class="about-card about-card-skills">
    <h2>Coding skills</h2>
    ${renderSkillList(ABOUT.codingSkills)}
    <h2 class="about-sub-heading">Design skills</h2>
    ${renderSkillList(ABOUT.designSkills)}
  </section>

  <section class="about-card about-card-articles">
    <h2>Articles I've published</h2>
    <p class="about-articles-intro">
      I share my knowledge on
      <a href="${SITE.developerLifeUrl}" target="_blank" rel="noopener noreferrer" class="about-link">developerlife.com</a>
      and
      <a href="${SITE.mediumUrl}" target="_blank" rel="noopener noreferrer" class="about-link">Medium</a>.
    </p>
    <ul class="about-dash-list">
      ${articles}
    </ul>
  </section>
</div>`;
}
