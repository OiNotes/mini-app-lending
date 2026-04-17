import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const URL = process.env.URL ?? "http://localhost:3002";
const OUT = "/tmp/deli-shots";
mkdirSync(OUT, { recursive: true });

const run = async () => {
  const browser = await chromium.launch();

  // DESKTOP @ 1440
  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const dpage = await desktop.newPage();
  await dpage.goto(URL, { waitUntil: "networkidle" });
  await dpage.waitForTimeout(800);

  // Full page
  await dpage.screenshot({
    path: `${OUT}/desktop-full.png`,
    fullPage: true,
  });

  // Per-section screenshots — scroll & shoot viewport
  const sectionLabels = [
    "01-hero",
    "02-proofbar",
    "03-platforms",
    "04-formats",
    "05-howitworks",
    "06-guarantees",
    "07-ctasliver",
    "08-whynotcheapest",
    "09-reviews",
    "10-finalcta",
  ];

  const sections = await dpage.$$("main > section");
  console.log(`found ${sections.length} sections`);

  for (let i = 0; i < sections.length; i++) {
    const s = sections[i];
    const label = sectionLabels[i] ?? `section-${i}`;
    await s.scrollIntoViewIfNeeded();
    await dpage.waitForTimeout(500);
    // scroll a bit up so header overlay doesn't obscure
    await dpage.evaluate(() => window.scrollBy(0, -80));
    await dpage.waitForTimeout(300);
    await dpage.screenshot({ path: `${OUT}/desktop-${label}.png` });
  }

  await desktop.close();

  // MOBILE @ 390 (iPhone 14 size)
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const mpage = await mobile.newPage();
  await mpage.goto(URL, { waitUntil: "networkidle" });
  await mpage.waitForTimeout(800);

  await mpage.screenshot({
    path: `${OUT}/mobile-full.png`,
    fullPage: true,
  });

  // First mobile viewport
  await mpage.screenshot({ path: `${OUT}/mobile-hero.png` });

  // Scroll ~800 (proof-bar + platforms area)
  await mpage.evaluate(() => window.scrollTo(0, 800));
  await mpage.waitForTimeout(400);
  await mpage.screenshot({ path: `${OUT}/mobile-scroll-800.png` });

  await mpage.evaluate(() => window.scrollTo(0, 1700));
  await mpage.waitForTimeout(400);
  await mpage.screenshot({ path: `${OUT}/mobile-scroll-1700.png` });

  await mobile.close();
  await browser.close();

  console.log("done");
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
