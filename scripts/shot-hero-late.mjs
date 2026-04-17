import { chromium } from "playwright";

const run = async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3002", { waitUntil: "networkidle" });
  await page.waitForTimeout(3500);
  const el = await page.$("main > section:nth-of-type(1)");
  if (el) await el.screenshot({ path: "/tmp/deli-shots/hero-late.png" });
  await browser.close();
  console.log("done");
};
run().catch(e => { console.error(e); process.exit(1); });
