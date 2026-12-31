# Nadia Idris Portfolio

Zero-dependency Static Multi-Page Application (MPA) built with Node.js built-ins, modern CSS, and Light-DOM Web Components.

## Architecture
- **0 npm dependencies** (`node_modules` and lockfile eliminated).
- **Static MPA**: [`build.mjs`](build.mjs) renders 11 semantic HTML pages, bundled CSS/JS, and static assets into `docs/` in ~100ms using only Node.js built-ins (`node:fs`, `node:path`, `node:crypto`).
- **Light-DOM Web Components** (`src/scripts/`, ~3.3 KB gzip total):
  - `<scroll-carousel>` — CSS Scroll Snap + `IntersectionObserver` arrow controls.
  - `<image-lightbox>` — shared native `<dialog closedby="any">` lightbox for images and looping videos.
  - `<youtube-facade>` — click-to-load `youtube-nocookie.com` video embeds.
  - `<theme-toggle>` — light/dark preference synced with `localStorage` and `prefers-color-scheme`, replaying the SVG logo animation on theme changes.
  - `<copy-email>` — one-click clipboard copy with `mailto:` fallback and `aria-live` feedback.
  - `<contact-pill>` — collapsible floating contact bar with `inert` state management.
- **Modern CSS** (`src/styles/`, ~7 KB gzip): `@layer`, `light-dark()`, `color-scheme`, `oklch` gradients, CSS Nesting, Popover API + CSS Anchor Positioning, `@starting-style`, `transition-behavior: allow-discrete`, Container Queries, `clamp()`, `text-wrap: balance`, `:has()`, and `@view-transition { navigation: auto; }`.
- **Optimized Media & Fonts**:
  - Responsive WebP images with `srcset`, `sizes`, intrinsic `width`/`height`, and `loading="lazy"`.
  - Muted looping MP4/WebM `<video>` demos with WebP posters (replacing ~54 MB of GIFs).
  - Subsetted self-hosted `.woff2` fonts (`120 KB` total, `font-display: swap`).
  - Consolidated `currentColor` SVG sprite (`src/assets/icons/sprite.svg`).
- **Security**: Strict Content Security Policy (hash-based inline theme initializer, zero `'unsafe-inline'`, zero third-party analytics/fonts).

## Repository Layout
- `src/` — source templates (`src/templates/`), structured page content (`src/content/`), stylesheets (`src/styles/`), Light-DOM Web Components (`src/scripts/`), and media/fonts/icons (`src/assets/`)
- `static/` — root files copied verbatim into `docs/` (`CNAME`, `.nojekyll`, `favicon.svg`, `favicon.ico`, `robots.txt`)
- `build.mjs` / `dev.mjs` — zero-dependency static site generator and local file-watching preview server
- `tests/build.test.mjs` — zero-dependency verification suite (`node --test`)
- `docs/` — generated static site output committed to `main` and served directly by GitHub Pages

## Browser Support
Tested and built for the last 2 stable versions of **Chrome, Edge, Firefox, and Safari**.

## Build & Local Preview (Requires Node.js >= 22)

```bash
npm run dev    # Build to docs/, watch src/, and serve http://127.0.0.1:4173
npm run build  # Build static site into docs/
npm test       # Run zero-dependency HTML, link, security, and size-budget tests
```

## Deployment (GitHub Pages)
GitHub Pages serves the generated static site directly from the `docs/` folder on the `main` branch at https://nadiaidris.com:

1. In GitHub repository **Settings → Pages**, set **Source** to **Deploy from a branch**, **Branch** to `main`, and **Folder** to `/docs`.
2. After editing anything in `src/` or `static/`, rebuild and verify:
   ```bash
   npm run build && npm test
   ```
3. Commit both your source changes and the regenerated `docs/` directory, then push to `main`.

`docs/CNAME` configures the custom domain (`nadiaidris.com`) and `docs/.nojekyll` tells GitHub Pages to serve the generated files directly without Jekyll processing.
