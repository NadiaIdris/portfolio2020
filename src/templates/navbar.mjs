import { SITE } from "../content/site.mjs";
import { escapeHtml, icon, renderBadgeIcons } from "./html.mjs";

function renderDropdownItems(items, currentPath) {
  return items
    .map((item) => {
      const isCurrent = currentPath === item.href;
      const aria = isCurrent ? ' aria-current="page"' : "";
      const cls = isCurrent ? ' class="dropdown-item is-selected"' : ' class="dropdown-item"';
      return `<a href="${item.href}"${cls}${aria}>
        <span class="dropdown-label">${escapeHtml(item.label)}</span>
        <span class="app-logos-container">${renderBadgeIcons(item.badges)}</span>
      </a>`;
    })
    .join("\n");
}

function renderNavDropdown({ id, key, label, items, isSelected, dropdownClass = "", currentPath }) {
  const menuClass = ["dropdown", dropdownClass].filter(Boolean).join(" ");
  return `<div class="nav-dropdown-wrapper">
        <button
          type="button"
          class="nav-link nav-trigger nav-trigger-${key}${isSelected ? " nav-selected" : ""}"
          popovertarget="${id}"
          aria-expanded="false"
          aria-controls="${id}"
        >${escapeHtml(label)}${icon("icon-chevron-down", { className: "nav-chevron", width: 10, height: 10 })}</button>
        <div id="${id}" popover class="nav-popover nav-popover-${key}">
          <div class="nav-popover-arrow" aria-hidden="true"></div>
          <div class="${menuClass}">
            ${renderDropdownItems(items, currentPath)}
          </div>
        </div>
      </div>`;
}

export function renderNavbar(currentPath) {
  const isHome = currentPath === "/";
  const isAbout = currentPath === "/about/";
  const isCode = SITE.codeNav.some((item) => item.href === currentPath);
  const isDesign = SITE.designNav.some((item) => item.href === currentPath);

  return `<header class="site-header" id="app-bar">
  <div class="site-header-inner">
    <a href="/" class="logo-link" aria-label="Nadia Idris home page" title="Nadia Idris home page">
      <svg class="logo logo-light" width="40" height="22" viewBox="215 130 442 240" aria-hidden="true" focusable="false">
        <path class="logo-light-n" d="M 215 130 L 312 130 L 410 238 L 410 370 L 312 272 L 312 370 L 215 370 Z" />
        <rect class="logo-light-yellow" x="410" y="130" width="97" height="240" />
        <circle class="logo-light-yellow logo-dot logo-light-dot" cx="0" cy="0" r="48" />
      </svg>
      <svg class="logo logo-dark" width="40" height="22" viewBox="190 140 500 280" aria-hidden="true" focusable="false">
        <polygon class="logo-dark-shape" points="190,140 300,140 415,295 415,140 525,140 525,420 415,420 300,265 300,420 190,420" />
        <circle class="logo-dark-shape logo-dot logo-dark-dot" cx="0" cy="0" r="55" />
      </svg>
    </a>

    <nav class="site-nav" aria-label="Primary">
      <a href="/" class="nav-link${isHome ? " nav-selected" : ""}"${isHome ? ' aria-current="page"' : ""}>Home</a>

      ${renderNavDropdown({
        id: "code-dropdown",
        key: "code",
        label: "Code",
        items: SITE.codeNav,
        isSelected: isCode,
        dropdownClass: "code-dropdown-width",
        currentPath,
      })}

      ${renderNavDropdown({
        id: "designs-dropdown",
        key: "designs",
        label: "Designs",
        items: SITE.designNav,
        isSelected: isDesign,
        currentPath,
      })}

      <a href="/about/" class="nav-link${isAbout ? " nav-selected" : ""}"${isAbout ? ' aria-current="page"' : ""}>About</a>
    </nav>

    <div class="nav-actions">
      <theme-toggle>
        <button
          type="button"
          role="switch"
          aria-checked="false"
          aria-label="Toggle dark theme"
          class="theme-switch"
        >
          <span class="theme-switch-thumb">
            ${icon("icon-moon", { className: "theme-switch-icon", width: 12, height: 12 })}
          </span>
        </button>
      </theme-toggle>
      <a
        href="${SITE.repoUrl}"
        target="_blank"
        rel="noopener noreferrer"
        title="Nadia Idris portfolio GitHub repository"
        aria-label="Nadia Idris portfolio GitHub repository"
        class="nav-github-link"
      >
        ${icon("icon-github", { className: "github-logo", width: 24, height: 24 })}
      </a>
    </div>
  </div>
</header>`;
}
