import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
const b = await chromium.launch({ channel: "chrome" });
for (const [width, height] of [
  [1440, 900],
  [390, 844],
]) {
  const p = await b.newPage({
    viewport: { width, height },
    deviceScaleFactor: width === 390 ? 3 : 1,
  });
  p.on("pageerror", console.error);
  await p.goto(pathToFileURL("Portfolio.html").href);
  await p.waitForTimeout(1200);
  console.log(
    width,
    await p.evaluate(async () => {
      const gaps = [];
      let last = performance.now(),
        start = last;
      await new Promise((done) =>
        requestAnimationFrame(function step(t) {
          if (t > last) gaps.push(t - last);
          last = t;
          const f = (t - start) / 2400;
          scrollTo({
            top: innerHeight * Math.sin(f * Math.PI),
            behavior: "instant",
          });
          if (f < 1) requestAnimationFrame(step);
          else done();
        }),
      );
      return {
        frames: gaps.length,
        over33: gaps.filter((x) => x > 33).length,
        worst: Math.round(Math.max(...gaps)),
      };
    }),
  );
  await p.locator(".motion").click({ timeout: 3000 });
  await p.getByLabel("Play animation").click();
  await p.close();
}
await b.close();
