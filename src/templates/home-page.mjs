import { HOME } from "../content/home.mjs";
import { CODING_PROJECTS, DESIGN_PROJECTS } from "../content/projects/index.mjs";
import { SITE } from "../content/site.mjs";
import { escapeHtml } from "./html.mjs";
import {
  renderExternalButton,
  renderProjectsCarousel,
} from "./sections.mjs";

function renderPrinciples() {
  const cards = HOME.principles
    .map(
      (p) => `<article class="principle-card">
      <h3>${escapeHtml(p.title)}</h3>
      <p>${p.html || escapeHtml(p.description)}</p>
    </article>`
    )
    .join("\n    ");

  return `<section class="home-section principles-section">
  <h2 class="section-heading">${escapeHtml(HOME.principlesHeading)}</h2>
  <div class="principles-grid">
    ${cards}
  </div>
</section>`;
}

function renderTestimonials() {
  const cards = HOME.testimonials
    .map(
      (t) => `<article class="testimonial-card">
      <div class="testimonial-author">
        <h3>${escapeHtml(t.name)}</h3>
        <p class="testimonial-role">${escapeHtml(t.role)}</p>
      </div>
      <div class="testimonial-body">
        <p class="testimonial-lead">${escapeHtml(t.lead)}</p>
        <p class="testimonial-detail">${escapeHtml(t.detail)}</p>
      </div>
    </article>`
    )
    .join("\n    ");

  return `<section class="testimonials-section">
  <h2 class="section-heading">Testimonials</h2>
  <div class="testimonials-grid">
    ${cards}
  </div>
</section>`;
}

export function renderHomePage() {
  return `<section class="hero-banner">
  <h1 class="hero-title home-hero-title">${escapeHtml(HOME.tagline)}</h1>
  <p class="hero-subtitle">
    <a href="/about/" class="hero-name">${escapeHtml(HOME.name)}</a>
    <span class="hero-sep" aria-hidden="true">&middot;</span>
    <span>${escapeHtml(HOME.subtitle)}</span>
  </p>
  <div class="hero-actions-mobile-only">
    ${renderExternalButton(SITE.linkedinUrl, "View my LinkedIn profile")}
    ${renderExternalButton(SITE.githubProfileUrl, "View my GitHub page")}
  </div>
</section>

${renderPrinciples()}
${renderProjectsCarousel("Coding projects", CODING_PROJECTS, {
  variant: "coding",
  subtitle: "Older personal projects and prototypes. Most of my recent engineering work is private.",
})}
${renderProjectsCarousel("Design projects", DESIGN_PROJECTS, {
  variant: "design",
  subtitle: "Real products I designed for clients and startups.",
})}
${renderTestimonials()}`;
}
