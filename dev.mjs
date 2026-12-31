import { execFile } from "node:child_process";
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { watch } from "node:fs";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const ROOT = process.cwd();
const DOCS = path.join(ROOT, "docs");
const PORT = Number(process.env.PORT || 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

async function runBuild() {
  const { stdout } = await execFileAsync(process.execPath, [
    path.join(ROOT, "build.mjs"),
  ]);
  if (stdout.trim()) console.log(stdout.trim());
}

await runBuild();

let rebuilding = false;
let pending = false;

async function triggerBuild() {
  if (rebuilding) {
    pending = true;
    return;
  }
  rebuilding = true;
  try {
    await runBuild();
  } catch (err) {
    console.error("Build failed:", err.stderr || err.message);
  } finally {
    rebuilding = false;
    if (pending) {
      pending = false;
      triggerBuild();
    }
  }
}

watch(path.join(ROOT, "src"), { recursive: true }, () => {
  triggerBuild();
});

const server = http.createServer(async (req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const safePath = path.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, "");
  let filePath = path.join(DOCS, safePath);

  try {
    const info = await stat(filePath);
    if (info.isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
    const content = await readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(content);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Preview server running at http://127.0.0.1:${PORT}`);
});
