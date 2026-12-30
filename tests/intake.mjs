import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("test-results", { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1440, 390, 768]) {
    const p = await browser.newPage({
      viewport: { width, height: 900 },
      deviceScaleFactor: width === 1440 ? 0.65 : 0.85,
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(6500);
    p.on("pageerror", console.error);
    let submitted;
    await p.route("https://site.test/**", (r) => {
      const path = new URL(r.request().url()).pathname;
      if (path === "/api/enquiries") {
        submitted = r.request().postDataJSON();
        return r.fulfill({ status: 201, json: { saved: true } });
      }
      return r.fulfill({
        path: "dist" + (path === "/" ? "/index.html" : path),
      });
    });
    await p.goto("https://site.test/");
    await p.locator("h1").waitFor();
    const shot = (name) =>
      p.screenshot({
        path: "test-results/" + name + width + ".jpg",
        quality: 90,
      });
    await shot("newhero");
    assert.equal(await p.evaluate(() => document.body.scrollWidth), width);
    for (const plan of await p.locator(".plan").all()) {
      await plan.locator("a").click();
      assert.equal(
        await p.locator("select").inputValue(),
        await plan.locator("h3").innerText(),
      );
    }
    await shot("intake");
    assert.equal(await p.locator("details[open]").count(), 3);
    for (const project of await p.locator(".projects article").all()) {
      await project.locator(".preview").click();
      await p.locator(".build-similar").click();
      assert.equal(
        await p.locator("select").inputValue(),
        await project.locator("small").first().innerText(),
      );
      await p.waitForURL("**/#contact");
    }
    await p.fill("[name=name]", "Test");
    await p.fill("[name=description]", "I need help with a booking page");
    await p.fill("[name=contact]", "invalid");
    await p.locator(".submit").click();
    assert.equal(submitted, undefined);
    await p.fill("[name=contact]", "test@example.com");
    await p.locator(".submit").click();
    await p.getByText(/received your enquiry/).waitFor();
    assert.equal(submitted.service, "AI Receptionist");
    console.log(width, "passed");
    await p.close();
  }
} finally {
  await browser.close();
}
