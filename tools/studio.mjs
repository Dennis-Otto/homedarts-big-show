// A page of this folder in the Chrome of this computer, for everything that needs a canvas or the graphics card.
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { chromium } from "playwright-core";

const ROOT = resolve(import.meta.dirname, "..");
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".json": "application/json",
  ".ttf": "font/ttf",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".wav": "audio/wav",
  ".m4a": "audio/mp4",
  ".mp4": "video/mp4",
};

export async function studio(module, { width = 1920, height = 1080, scale = 1, more = {}, url = null, args = [] } = {}) {
  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url, "http://x").pathname);
    try {
      const body =
        path === "/"
          ? `<!doctype html><meta charset="utf-8"><body style="margin:0;background:#000">${module ? `<script type="module" src="${module}"></script>` : ""}`
          : readFileSync(join(ROOT, path));
      response
        .writeHead(200, { "content-type": path === "/" ? TYPES[".html"] : (TYPES[extname(path)] ?? "application/octet-stream"), "cache-control": "no-store" })
        .end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-gpu", "--ignore-gpu-blocklist", ...(process.platform === "win32" ? ["--use-angle=d3d11"] : []), ...args],
  });
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, ...more });
  page.on("pageerror", (error) => console.error("PAGE", error.stack ?? error.message));
  const said = new Set();
  page.on("console", (message) => {
    const text = message.text().slice(0, 1800);
    if (said.has(text) || /404/.test(text)) return;
    said.add(text);
    console.log("console:", text);
  });
  await page.goto(`http://127.0.0.1:${server.address().port}${url ?? "/"}`);
  await page.waitForFunction(() => window.ready, null, { timeout: 60000 });
  return {
    page,
    browser,
    base: `http://127.0.0.1:${server.address().port}`,
    close: async () => {
      await browser.close();
      server.close();
      server.closeAllConnections?.();
    },
  };
}
