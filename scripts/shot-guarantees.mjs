import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const OUT = "/tmp/deli-shots";
mkdirSync(OUT, { recursive: true });

const run = async () => {
  const browser = await chromium.launch();

  const d = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const dp = await d.newPage();
  await dp.goto("http://localhost:3002", { waitUntil: "networkidle" });
  await dp.waitForTimeout(300);
  await dp.evaluate(() => {
    const el = document.querySelector("section#guarantees");
    if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
    window.scrollBy(0, -40);
  });
  await dp.waitForTimeout(2000);
  const g = await dp.$("section#guarantees");
  if (g) await g.screenshot({ path: `${OUT}/guarantees-desktop.png` });
  await d.close();

  const m = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const mp = await m.newPage();
  await mp.goto("http://localhost:3002", { waitUntil: "networkidle" });
  await mp.waitForTimeout(300);
  await mp.evaluate(() => {
    const el = document.querySelector("section#guarantees");
    if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
  });
  await mp.waitForTimeout(2000);
  const gm = await mp.$("section#guarantees");
  if (gm) await gm.screenshot({ path: `${OUT}/guarantees-mobile.png` });
  await m.close();

  await browser.close();
  console.log("done");
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
