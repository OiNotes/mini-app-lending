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
  await dp.waitForTimeout(1200);
  await dp.screenshot({ path: `${OUT}/full-desktop.png`, fullPage: true });
  await d.close();

  await browser.close();
  console.log("done");
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
