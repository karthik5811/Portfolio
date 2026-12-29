import { mkdirSync } from "node:fs";
mkdirSync("test-results", { recursive: true });
import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
for (const [width, height] of [
  [1440, 900],
  [390, 844],
  [768, 1024],
]) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: width > 1000 ? 0.65 : 0.8,
  });
  page.on("pageerror", console.error);
  await page.route("http://portfolio.test/**", (route) => {
    const path = new URL(route.request().url()).pathname;
    return route.fulfill({
      path: "dist" + (path === "/" ? "/index.html" : path),
    });
  });
  await page.goto("http://portfolio.test/");
  await page.waitForTimeout(1300);
  await page.screenshot({
    path: "test-results/review-" + width + ".jpg",
    quality: 90,
  });
  console.log(
    width,
    await page.evaluate(() => [
      document.body.scrollWidth,
      document.querySelector("#top").offsetHeight,
    ]),
  );
  const stage = page.locator(".stage");
  const first = await stage.getAttribute("href");
  await page.getByLabel("Next project").click();
  if ((await stage.getAttribute("href")) === first)
    throw Error("Project did not change");
  await page.keyboard.press("ArrowLeft");
  if ((await stage.getAttribute("href")) !== first)
    throw Error("Previous project did not restore");
  if (await page.evaluate(() => document.body.scrollWidth > innerWidth))
    throw Error("Horizontal overflow");
  if (width === 390) await page.locator(".menu").click();
  await page.locator("nav a").first().click();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: "test-results/review-work" + width + ".jpg" });

  for (const link of await page.locator(".projects .preview").all()) {
    const url = await link.getAttribute("href");
    await link.evaluate((el) =>
      el.scrollIntoView({ behavior: "instant", block: "center" }),
    );
    await page.waitForTimeout(800);

    if (!(await link.locator("img").evaluate((img) => img.naturalWidth > 0)))
      throw Error("Missing image");
    await link.click();
    await page.locator("dialog[open]").waitFor({ timeout: 3000 });
    const expected = {
      "#luxespace": "https://luxespace.karthiknani347.workers.dev/",
      "#mint-dental": "https://mint-dental-demo.karthiknani347.workers.dev/",
    }[url];
    if (expected) {
      for (const selector of [
        `article:has(.preview[href="${url}"]) .live-demo`,
        "dialog .live-demo",
      ]) {
        const demo = page.locator(selector);
        if (
          !(await demo.isVisible()) ||
          (await demo.getAttribute("href")) !== expected ||
          (await demo.getAttribute("target")) !== "_blank"
        )
          throw Error(`Invalid ${url} demo link`);
      }
    }
    if (!page.url().endsWith(url)) throw Error("Project mismatch");
    await page.screenshot({
      path: "test-results/" + url.slice(1) + width + ".jpg",
    });
    await page.keyboard.press("Escape");
    await page.locator("dialog[open]").waitFor({ state: "hidden" });
  }
  await page.close();
}
await browser.close();
