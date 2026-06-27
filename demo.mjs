/** Render regexpel in a real browser, record a short demo + screenshot. */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const require = createRequire(import.meta.url);
const { chromium } = require("/Users/aldoryanda/project/design-id/node_modules/playwright");
const here = dirname(fileURLToPath(import.meta.url));
const url = "file://" + join(here, "index.html");

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 920, height: 820 }, deviceScaleFactor: 2,
  recordVideo: { dir: here, size: { width: 920, height: 820 } } });
const page = await ctx.newPage();
await page.goto(url);
await page.waitForTimeout(1100);
const rx = await page.locator("#rx").innerText();
const score = await page.locator("#score").innerText();
await page.screenshot({ path: join(here, "card.png") });
// show the live "try" feel
await page.click("#try");
for (const s of ["2026-06-27"]) { await page.type("#try", s, { delay: 70 }); }
await page.waitForTimeout(1300);
await page.fill("#try", "");
await page.type("#try", "27/06/2026", { delay: 70 });
await page.waitForTimeout(1500);
await ctx.close();
await browser.close();
console.log("regex:", rx);
console.log("score:", score);
if (!/\^\\d\{4\}-/.test(rx)) { console.error("FAIL: unexpected regex"); process.exit(1); }
if (!/^6\/6/.test(score)) { console.error("FAIL: not all examples satisfied:", score); process.exit(1); }
console.log("PASS: generated the date regex, 6/6 examples satisfied");
