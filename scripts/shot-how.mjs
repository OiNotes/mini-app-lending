import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const OUT = "/tmp/deli-shots";
mkdirSync(OUT, { recursive: true });

const WAITS = [
  { label: "cart", ms: 900 },
  { label: "pay", ms: 2400 },
  { label: "success-burst", ms: 3700 },
  { label: "success", ms: 5200 },
];

const run = async () => {
  const browser = await chromium.launch();

  for (const { label, ms } of WAITS) {
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    });
    const page = await ctx.newPage();
    await page.goto("http://localhost:3002", { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    // instant-jump to #how so IO fires right away
    await page.evaluate(() => {
      const el = document.querySelector("section#how");
      if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
      window.scrollBy(0, -40);
    });
    await page.waitForTimeout(ms);
    const how = await page.$("section#how");
    if (how) {
      await how.screenshot({ path: `${OUT}/how-${label}.png` });
    }
    await ctx.close();
  }

  // Mobile final success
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
    const el = document.querySelector("section#how");
    if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
  });
  await mp.waitForTimeout(4800);
  const hm = await mp.$("section#how");
  if (hm) await hm.screenshot({ path: `${OUT}/how-mobile-success.png` });
  await m.close();

  await browser.close();
  console.log("done");
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
