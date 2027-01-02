import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { renderLayout } from "./src/templates/layout.mjs";
import { renderHomePage } from "./src/templates/home-page.mjs";
import { renderAboutPage } from "./src/templates/about-page.mjs";
import { renderProjectPage } from "./src/templates/project-page.mjs";
import { ALL_PROJECTS } from "./src/content/projects/index.mjs";
import { SITE } from "./src/content/site.mjs";

const ROOT = process.cwd();
const DOCS = path.join(ROOT, "docs");

const CSS_FILES = [
  "src/styles/tokens.css",
  "src/styles/base.css",
  "src/styles/layout.css",
  "src/styles/components.css",
  "src/styles/pages.css",
];

async function writePage(routePath, html) {
  const relDir = routePath.replace(/^\/|\/$/g, "");
  const outDir = relDir ? path.join(DOCS, relDir) : DOCS;
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, "index.html"), html, "utf8");
}

const JS_FILES = [
  "src/scripts/dom.js",
  "src/scripts/theme-toggle.js",
  "src/scripts/scroll-carousel.js",
  "src/scripts/image-lightbox.js",
  "src/scripts/youtube-facade.js",
  "src/scripts/copy-email.js",
  "src/scripts/contact-pill.js",
  "src/scripts/main.js",
];

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{};,])\s*/g, "$1")
    .replace(/:\s+/g, ":")
    .replace(/;}/g, "}")
    .trim();
}

function stripJsImportsAndComments(js) {
  return js
    .replace(/^\s*import\s+(?:[^"']+\s+from\s+)?["']\.\/[^"']+["'];\s*$/gm, "")
    .replace(/^\s*export\s+(?=(?:const|let|var|function|class)\b)/gm, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/^\s+/gm, "")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

async function buildCss() {
  const parts = await Promise.all(
    CSS_FILES.map((file) => readFile(path.join(ROOT, file), "utf8"))
  );
  const combined = minifyCss(
    `@layer reset, tokens, base, layout, components, pages;\n` +
      parts.join("\n")
  );
  await mkdir(path.join(DOCS, "assets"), { recursive: true });
  await writeFile(path.join(DOCS, "assets/styles.css"), combined, "utf8");
}

export async function bundleJs() {
  const parts = await Promise.all(
    JS_FILES.map((file) => readFile(path.join(ROOT, file), "utf8"))
  );
  return parts.map(stripJsImportsAndComments).join("\n") + "\n";
}

async function buildJs() {
  const combined = await bundleJs();
  await mkdir(path.join(DOCS, "assets/scripts"), { recursive: true });
  await writeFile(path.join(DOCS, "assets/scripts/main.js"), combined, "utf8");
}

export async function buildSite() {
  const start = performance.now();
  await rm(DOCS, { recursive: true, force: true });
  await mkdir(DOCS, { recursive: true });

  // Copy static root files (.nojekyll, CNAME, favicon.svg, favicon.ico, robots.txt)
  await cp(path.join(ROOT, "static"), DOCS, { recursive: true });

  // Copy optimized media, fonts, and icons
  await cp(path.join(ROOT, "src/assets"), path.join(DOCS, "assets"), {
    recursive: true,
  });

  // Build single layered CSS stylesheet and single vanilla ES module bundle
  await buildCss();
  await buildJs();

  // Render Home page
  await writePage(
    "/",
    renderLayout({
      title: "Home",
      description: SITE.description,
      currentPath: "/",
      content: renderHomePage(),
    })
  );

  // Render About page
  await writePage(
    "/about/",
    renderLayout({
      title: "About",
      description: "About Nadia Idris, full stack software engineer and former product designer.",
      currentPath: "/about/",
      content: renderAboutPage(),
    })
  );

  // Render all 9 project pages
  for (const project of ALL_PROJECTS) {
    await writePage(
      project.href,
      renderLayout({
        title: project.title,
        description: project.description,
        currentPath: project.href,
        content: renderProjectPage(project),
        hasLightbox: Boolean(project.hasLightbox),
        hasYoutube: Boolean(project.hasYoutube),
      })
    );
  }

  const ms = Math.round(performance.now() - start);
  console.log(`Built ${ALL_PROJECTS.length + 2} pages to docs/ in ${ms}ms`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  buildSite().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
