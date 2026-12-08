// Builds the local imagery set for the homepage journey.
//
// The journey flies one fixed camera path, so it only ever needs the same few
// hundred map tiles. This script scrolls the journey at several screen shapes
// with an empty local set, so every tile comes from the source service, saves
// each one under public/tiles, and writes the list to src/data/tileManifest.json.
//
// Re-run it after changing the camera path (src/lib/cameraPath.ts):
//   1. empty src/data/tileManifest.json to []
//   2. pnpm dev
//   3. node scripts/capture-tiles.mjs [http://localhost:3000]
// Needs playwright-core and a local Chrome.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const BASE = process.argv[2] ?? "http://localhost:3000";
const ROOT = process.env.SITE_ROOT ?? path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = /\/v4\/mapbox\.satellite\/(\d+\/\d+\/\d+)\.webp/; // z / x / y
const VIEWPORTS = [
  [1440, 900],
  [1920, 1080],
  [1280, 720],
  [1024, 768],
  [820, 1180],
  [390, 844],
  [430, 932],
];
const STEPS = 240;

const saved = new Set();
const pending = [];
const browser = await chromium.launch({ channel: "chrome", headless: true });

for (const [width, height] of VIEWPORTS) {
  const page = await (await browser.newContext({ viewport: { width, height } })).newPage();
  page.on("response", (res) => {
    const m = SOURCE.exec(res.url());
    if (!m || res.status() !== 200) return;
    const key = m[1];
    if (saved.has(key)) return;
    saved.add(key);
    pending.push(
      res
        .body()
        .then(async (body) => {
          const file = path.join(ROOT, "public", "tiles", `${key}.webp`);
          await mkdir(path.dirname(file), { recursive: true });
          await writeFile(file, body);
        })
        // A response still arriving as the page closes has no body to read.
        .catch(() => saved.delete(key)),
    );
  });
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForSelector(".mapboxgl-canvas", { timeout: 30000 });
  await page.waitForTimeout(4000);
  const limit = await page.evaluate(() => {
    const t = document.querySelector(".journey-track");
    return t.offsetTop + t.offsetHeight - window.innerHeight;
  });
  for (let i = 0; i <= STEPS; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), (limit * i) / STEPS);
    await page.waitForTimeout(350);
  }
  await page.waitForTimeout(2000);
  await page.context().close();
  console.log(`${width}x${height}: ${saved.size} tiles so far`);
}

await Promise.all(pending);
await browser.close();
const keys = [...saved].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
await writeFile(path.join(ROOT, "src", "data", "tileManifest.json"), `${JSON.stringify(keys)}\n`);
console.log(`saved ${keys.length} tiles`);
