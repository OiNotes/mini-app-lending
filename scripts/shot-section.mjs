import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const OUT = "/tmp/deli-shots";
mkdirSync(OUT, { recursive: true });

// Usage: node shot-section.mjs "main > section:nth-of-type(6)" why
const SELECTOR = process.argv[2] ?? "main > section:nth-of-type(6)";
const LABEL = process.argv[3] ?? "section";

const run = async () => {
  const browser = await chromium.launch();

  const d = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const dp = await d.newPage();
  await dp.goto("http://localhost:3002", { waitUntil: "networkidle" });
  await dp.waitForTimeout(300);
  await dp.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
    window.scrollBy(0, -30);
  }, SELECTOR);
  await dp.waitForTimeout(1600);
  const el = await dp.$(SELECTOR);
  if (el) await el.screenshot({ path: `${OUT}/${LABEL}-desktop.png` });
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
  await mp.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
  }, SELECTOR);
  await mp.waitForTimeout(1600);
  const em = await mp.$(SELECTOR);
  if (em) await em.screenshot({ path: `${OUT}/${LABEL}-mobile.png` });
  await m.close();

  await browser.close();
  console.log("done");
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
