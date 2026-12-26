import { mkdirSync } from "node:fs";
mkdirSync("test-results", { recursive: true });
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({
  viewport: { width: 1400, height: 900 },
  reducedMotion: "reduce",
});
p.on("pageerror", console.error);
await p.goto(pathToFileURL("Portfolio.html").href);
await p.waitForTimeout(850);
const hide = await p.addStyleTag({
  content: "#top > :not(canvas){visibility:hidden}",
});
await p
  .locator("canvas")
  .screenshot({ path: "test-results/still.jpg", quality: 95 });
await hide.evaluate((el) => el.remove());
await p.locator(".motion").click({ timeout: 4000 });
await p.waitForTimeout(3200);
await p.setViewportSize({ width: 390, height: 844 });
await p.waitForTimeout(600);
await p.screenshot({ path: "test-results/moving.jpg" });
await b.close();
