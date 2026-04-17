import { chromium } from "playwright";

const run = async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3002", { waitUntil: "networkidle" });
  await page.waitForTimeout(3500);

  const result = await page.evaluate(() => {
    const svgs = Array.from(document.querySelectorAll("svg"));
    return svgs.map((s) => {
      const rect = s.getBoundingClientRect();
      const styles = getComputedStyle(s);
      return {
        hasBeam: s.outerHTML.includes("M -3 42") || s.outerHTML.includes("M -3 92"),
        width: rect.width,
        height: rect.height,
        position: styles.position,
        zIndex: styles.zIndex,
        mask: styles.maskImage || styles.webkitMaskImage,
        opacity: styles.opacity,
        display: styles.display,
      };
    }).filter((s) => s.hasBeam);
  });

  console.log(JSON.stringify(result, null, 2));

  const beamPath = await page.evaluate(() => {
    const paths = Array.from(document.querySelectorAll("path"));
    const beam = paths.find((p) => (p.getAttribute("d") || "").includes("M -3"));
    if (!beam) return null;
    const rect = beam.getBoundingClientRect();
    const styles = getComputedStyle(beam);
    return {
      d: beam.getAttribute("d"),
      stroke: styles.stroke,
      strokeWidth: styles.strokeWidth,
      strokeDasharray: styles.strokeDasharray,
      strokeDashoffset: styles.strokeDashoffset,
      opacity: styles.opacity,
      width: rect.width,
      height: rect.height,
      top: rect.top,
      left: rect.left,
    };
  });

  console.log("PATH:", JSON.stringify(beamPath, null, 2));

  const rawAttrs = await page.evaluate(() => {
    const paths = Array.from(document.querySelectorAll("path"));
    const beam = paths.find((p) => (p.getAttribute("d") || "").includes("M -3"));
    if (!beam) return null;
    const attrs = {};
    for (const a of beam.attributes) attrs[a.name] = a.value;
    return { attrs, outerHTML: beam.outerHTML };
  });
  console.log("RAW:", JSON.stringify(rawAttrs, null, 2));

  await browser.close();
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
