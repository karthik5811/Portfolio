import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1440, 390]) {
    const p = await browser.newPage({
      viewport: { width, height: 850 },
      deviceScaleFactor: 0.75,
    });
    await p.goto(pathToFileURL("Portfolio.html").href);
    const r = p.locator(".reviews");
    await p.mouse.move(1, 1);
    await r.evaluate((el) =>
      el.scrollIntoView({ behavior: "instant", block: "center" }),
    );
    const x = () =>
      r
        .locator(".review-track")
        .evaluate((el) => el.getBoundingClientRect().left);
    const delta = async () => {
      await p.waitForTimeout(160);
      const a = await x();
      await p.waitForTimeout(480);
      return a - (await x());
    };
    assert.ok((await delta()) > 3);
    await r.locator("h2").hover();
    assert.equal(await delta(), 0);
    await r.screenshot({ path: "test-results/strip" + width + ".jpg" });
    await r.getByLabel("Next review").click();
    assert.equal(await delta(), 0);
    await p.mouse.move(1, 1);
    assert.ok((await delta()) > 3);
    await p.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await delta(), 0);
    console.log(width, "pass");
    await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await p.screenshot({ path: "test-results/studio" + width + ".jpg" });
    await p.close();
  }
} finally {
  await browser.close();
}
