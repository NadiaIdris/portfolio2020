import test from "node:test";
import assert from "node:assert/strict";
import { access, readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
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

    // Single H1 per page
    const h1Count = (html.match(/<h1[\s>]/g) || []).length;
    assert.equal(h1Count, 1, `${route}: expected exactly 1 <h1>, got ${h1Count}`);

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
  for (const f of jsFiles) totalJs += (await stat(f)).size;
  assert.ok(totalJs < 12 * 1024, `Total JS (${totalJs}B) exceeded 12KB budget`);

  const cssSize = (await stat(path.join(DOCS, "assets/styles.css"))).size;
  assert.ok(cssSize < 35 * 1024, `Total CSS (${cssSize}B) exceeded 35KB budget`);

  const fontFiles = await walkFiles(path.join(DOCS, "assets/fonts"));
  let totalFonts = 0;
  for (const f of fontFiles) totalFonts += (await stat(f)).size;
  assert.ok(totalFonts < 150 * 1024, `Total fonts (${totalFonts}B) exceeded 150KB budget`);

  const allDocsFiles = await walkFiles(DOCS);
  const forbidden = allDocsFiles.filter((f) => /\.(gif|ttf)$/i.test(f));
  assert.deepEqual(forbidden, [], "docs/ should contain no .gif or .ttf files");
});
