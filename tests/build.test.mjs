import test from "node:test";
import assert from "node:assert/strict";
import { access, readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { buildSite } from "../build.mjs";

const ROOT = process.cwd();
const DOCS = path.join(ROOT, "docs");

const EXPECTED_ROUTES = [
  "/",
  "/about/",
  "/projects/students-app/",
  "/projects/spreadsheet-prototype/",
  "/projects/planner-app/",
  "/projects/weather-app/",
  "/projects/truckx/",
  "/projects/abbey-road-studios/",
  "/projects/uamp/",
  "/projects/inmusik/",
  "/projects/wholeworldband/",
];

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function walkFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...(await walkFiles(full)));
    } else {
      out.push(full);
    }
  }
  return out;
}

test("build generates all 11 static pages and required root files", async () => {
  await buildSite();

  for (const route of EXPECTED_ROUTES) {
    const file = path.join(DOCS, route.replace(/^\/|\/$/g, ""), "index.html");
    assert.equal(await exists(file), true, `Missing page for route ${route}`);
  }

  for (const rootFile of [".nojekyll", "CNAME", "favicon.svg", "favicon.ico", "robots.txt"]) {
    assert.equal(
      await exists(path.join(DOCS, rootFile)),
      true,
      `Missing static file ${rootFile}`
    );
  }

  const cname = (await readFile(path.join(DOCS, "CNAME"), "utf8")).trim();
  assert.equal(cname, "nadiaidris.com");
});

test("every HTML page passes semantics, security, internal link, and media checks", async () => {
  const spriteContent = await readFile(
    path.join(DOCS, "assets/icons/sprite.svg"),
    "utf8"
  );
  const symbolIds = new Set(
    [...spriteContent.matchAll(/<symbol\s+id="([^"]+)"/g)].map((m) => m[1])
  );

  for (const route of EXPECTED_ROUTES) {
    const htmlPath = path.join(DOCS, route.replace(/^\/|\/$/g, ""), "index.html");
    const html = await readFile(htmlPath, "utf8");

    assert.match(html, /^<!doctype html>/i, `${route}: missing doctype`);
    assert.match(html, /<title>Nadia Idris - .+?<\/title>/, `${route}: missing title`);
    assert.match(html, /<meta name="description" content=".+?">/, `${route}: missing description`);

    // Strict CSP — no unsafe-inline, no Google Analytics, no Google Fonts
    assert.match(html, /http-equiv="Content-Security-Policy"/, `${route}: missing CSP`);
    assert.doesNotMatch(html, /unsafe-inline/, `${route}: CSP should not use unsafe-inline`);
    assert.doesNotMatch(html, /googletagmanager|google-analytics|fonts\.googleapis/, `${route}: unexpected Google third-party reference`);

    // No broken interpolations
    assert.doesNotMatch(html, /\[object Object\]/, `${route}: found [object Object]`);
    assert.doesNotMatch(html, />\s*undefined\s*</, `${route}: found undefined text`);

    // Single H1 per page & core landmarks / accessibility checks
    const h1Count = (html.match(/<h1[\s>]/g) || []).length;
    assert.equal(h1Count, 1, `${route}: expected exactly 1 <h1>, got ${h1Count}`);
    assert.match(html, /<html lang="en">/, `${route}: missing lang attribute on <html>`);
    assert.match(html, /<a class="skip-link" href="#main-content">/, `${route}: missing skip link`);
    assert.match(html, /<main id="main-content" tabindex="-1">/, `${route}: missing focusable <main> landmark`);
    assert.match(html, /<nav\b[^>]*aria-label="[^"]+"/, `${route}: <nav> missing aria-label`);
    assert.doesNotMatch(html, /aria-haspopup="menu"/, `${route}: avoid aria-haspopup="menu" on non-menu disclosure popovers`);

    for (const m of html.matchAll(/<button\b([^>]*popovertarget="[^"]+"[^>]*)>/g)) {
      assert.match(m[1], /\baria-expanded="(?:true|false)"/, `${route}: popover trigger missing aria-expanded`);
      assert.match(m[1], /\baria-controls="[^"]+"/, `${route}: popover trigger missing aria-controls`);
    }

    const autoplayVideos = [...html.matchAll(/<video\b([^>]*\bautoplay\b[^>]*)>/g)];
    for (const m of autoplayVideos) {
      assert.match(m[1], /\btabindex="-1"/, `${route}: inline autoplay <video> inside zoom button must have tabindex="-1"`);
    }
    const videoToggles = (html.match(/\bdata-video-toggle\b/g) || []).length;
    assert.equal(
      videoToggles,
      autoplayVideos.length,
      `${route}: every autoplay <video> (${autoplayVideos.length}) must have a Pause/Play control (${videoToggles})`
    );

    // Contact pill copy label & new-tab screen-reader hints
    assert.match(
      html,
      /class="contact-strip-copy"[^>]*aria-label="Copy email address"/,
      `${route}: contact-strip-copy missing descriptive aria-label`
    );
    const newWindowIcons = (html.match(/#icon-new-window/g) || []).length;
    const newTabHints = (html.match(/<span class="sr-only"> \(opens in a new tab\)<\/span>/g) || []).length;
    assert.equal(
      newTabHints,
      newWindowIcons,
      `${route}: every icon-new-window (${newWindowIcons}) must pair with sr-only new-tab hint (${newTabHints})`
    );

    // Lightbox live status region when lightbox is rendered
    if (html.includes('id="lightbox-dialog"')) {
      assert.match(
        html,
        /data-lightbox-status[^>]*aria-live="polite"/,
        `${route}: lightbox dialog missing aria-live status region`
      );
    }

    // Project cards hide decorative media wrapper to avoid double-announcing title
    for (const m of html.matchAll(/<div\b([^>]*class="project-card-media"[^>]*)>/g)) {
      assert.match(m[1], /\baria-hidden="true"/, `${route}: project-card-media should be aria-hidden`);
    }

    // Carousel Prev/Next button labels must be unique per page
    const carouselLabels = [
      ...html.matchAll(/<button\b[^>]*data-carousel-(?:prev|next)[^>]*aria-label="([^"]+)"/g),
    ].map((m) => m[1]);
    assert.equal(
      new Set(carouselLabels).size,
      carouselLabels.length,
      `${route}: duplicate carousel button aria-labels: ${carouselLabels.join(", ")}`
    );

    // All internal href/src/poster links resolve in docs/
    for (const m of html.matchAll(/(?:href|src|poster)="(\/[^"]*)"/g)) {
      const raw = m[1];
      const [cleanPath, hash] = raw.split("#");
      if (cleanPath === "/") continue;

      const diskPath = cleanPath.endsWith("/")
        ? path.join(DOCS, cleanPath, "index.html")
        : path.join(DOCS, cleanPath);

      assert.equal(
        await exists(diskPath),
        true,
        `${route}: broken internal reference "${raw}"`
      );

      if (cleanPath === "/assets/icons/sprite.svg" && hash) {
        assert.equal(
          symbolIds.has(hash),
          true,
          `${route}: missing SVG symbol "#${hash}" in sprite.svg`
        );
      }
    }

    // All srcset variants resolve in docs/
    for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
      for (const candidate of m[1].split(",")) {
        const url = candidate.trim().split(/\s+/)[0];
        if (url.startsWith("/")) {
          assert.equal(
            await exists(path.join(DOCS, url)),
            true,
            `${route}: broken srcset entry "${url}"`
          );
        }
      }
    }

    // Every <img> has alt, width, height
    for (const m of html.matchAll(/<img\b([^>]+)>/g)) {
      const attrs = m[1];
      assert.match(attrs, /\balt="[^"]+"/, `${route}: <img> missing non-empty alt: ${attrs}`);
      assert.match(attrs, /\bwidth="\d+"/, `${route}: <img> missing width: ${attrs}`);
      assert.match(attrs, /\bheight="\d+"/, `${route}: <img> missing height: ${attrs}`);
    }

    // Every target="_blank" link has rel="noopener noreferrer"
    for (const m of html.matchAll(/<a\b([^>]*target="_blank"[^>]*)>/g)) {
      assert.match(
        m[1],
        /rel="[^"]*noopener[^"]*noreferrer[^"]*"/,
        `${route}: external link missing rel="noopener noreferrer": ${m[1]}`
      );
    }
  }
});

test("zero npm dependencies and strict asset size budgets", async () => {
  const pkg = JSON.parse(await readFile(path.join(ROOT, "package.json"), "utf8"));
  assert.equal(Object.keys(pkg.dependencies || {}).length, 0, "Expected 0 dependencies");
  assert.equal(Object.keys(pkg.devDependencies || {}).length, 0, "Expected 0 devDependencies");

  const jsFiles = await walkFiles(path.join(DOCS, "assets/scripts"));
  let totalJs = 0;
  let totalJsGzip = 0;
  for (const f of jsFiles) {
    const buf = await readFile(f);
    totalJs += buf.length;
    totalJsGzip += gzipSync(buf).length;
  }
  assert.ok(totalJs < 15 * 1024, `Total raw JS (${totalJs}B) exceeded 15KB budget`);
  assert.ok(totalJsGzip < 4 * 1024, `Total gzipped JS (${totalJsGzip}B) exceeded 4KB wire budget`);

  const cssContent = await readFile(path.join(DOCS, "assets/styles.css"), "utf8");
  const cssSize = Buffer.byteLength(cssContent, "utf8");
  assert.ok(cssSize < 35 * 1024, `Total CSS (${cssSize}B) exceeded 35KB budget`);

  // CSS accessibility invariants
  assert.match(cssContent, /:focus-visible\{outline:2px solid var\(--color-focus-ring\)/, "Missing high-contrast focus ring token");
  assert.match(cssContent, /scroll-padding-block:calc\(var\(--app-bar-height\) \+ 16px\) 84px/, "Missing scroll-padding-block for sticky header/contact pill");
  assert.match(cssContent, /@media \(forced-colors:active\)\{[^}]*color:CanvasText/, "Missing forced-colors fallback for gradient hero text");
  assert.match(cssContent, /\.carousel-track\{[^}]*padding-block:6px/, "Missing carousel track focus-ring padding");
  assert.match(cssContent, /@media \(prefers-reduced-motion:reduce\)\{@view-transition\{navigation:none\}/, "Missing reduced-motion view-transition disable");

  const fontFiles = await walkFiles(path.join(DOCS, "assets/fonts"));
  let totalFonts = 0;
  for (const f of fontFiles) totalFonts += (await stat(f)).size;
  assert.ok(totalFonts < 150 * 1024, `Total fonts (${totalFonts}B) exceeded 150KB budget`);

  const allDocsFiles = await walkFiles(DOCS);
  const forbidden = allDocsFiles.filter((f) => /\.(gif|ttf)$/i.test(f));
  assert.deepEqual(forbidden, [], "docs/ should contain no .gif or .ttf files");
});
