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
  await page.locator(".motion").click({ timeout: 3000 });
  await page.getByLabel("Play animation").click();
  if (width === 390) await page.locator(".menu").click();
  await page.locator("nav a").first().click();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: "test-results/review-work" + width + ".jpg" });

  for (const link of await page.locator(".projects a").all()) {
    const url = await link.getAttribute("href");
    await link.evaluate((el) =>
      el.scrollIntoView({ behavior: "instant", block: "center" }),
    );
    await page.waitForTimeout(800);
    if (url.includes("vite"))
      await page.screenshot({
        path: "test-results/review-bottom" + width + ".jpg",
      });
    if (!(await link.locator("img").evaluate((img) => img.naturalWidth > 0)))
      throw Error("missing preview");
    await page
      .context()
      .route(url, (route) =>
        route.fulfill({ body: "test", contentType: "text/html" }),
      );
    const [tab] = await Promise.all([page.waitForEvent("popup"), link.click()]);
    console.log(width, tab.url());
    if (tab.url() !== url) throw Error("wrong target");
    await tab.close();
  }
  await page.close();
}
await browser.close();
