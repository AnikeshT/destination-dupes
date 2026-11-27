const puppeteer = require("puppeteer-core");
const fs = require("fs");
const path = require("path");

async function main() {
  const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
  console.log("Launching Edge from:", edgePath);

  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log("Navigating to http://localhost:3000...");
  await page.goto("http://localhost:3000", { waitUntil: "networkidle2", timeout: 30000 });
  await new Promise((r) => setTimeout(r, 2000)); // wait for intro animations to settle

  const outDir = path.join(__dirname, "../screenshots");
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  // 1. Desktop Hero
  await page.screenshot({ path: path.join(outDir, "01_desktop_hero.png") });
  console.log("Captured 01_desktop_hero.png");

  // 2. Scroll to Thesis
  await page.evaluate(() => {
    const el = document.getElementById("thesis");
    if (el) el.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(outDir, "02_desktop_thesis.png") });
  console.log("Captured 02_desktop_thesis.png");

  // 3. Scroll to Matches
  await page.evaluate(() => {
    const el = document.getElementById("matches");
    if (el) el.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(outDir, "03_desktop_matches.png") });
  console.log("Captured 03_desktop_matches.png");

  // 4. Scroll to Calculator
  await page.evaluate(() => {
    const el = document.getElementById("calculator");
    if (el) el.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(outDir, "04_desktop_calculator.png") });
  console.log("Captured 04_desktop_calculator.png");

  // 5. Scroll to Finder
  await page.evaluate(() => {
    const el = document.getElementById("finder");
    if (el) el.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(outDir, "05_desktop_finder.png") });
  console.log("Captured 05_desktop_finder.png");

  // 6. Mobile Hero
  await page.setViewport({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(outDir, "06_mobile_hero.png") });
  console.log("Captured 06_mobile_hero.png");

  await browser.close();
  console.log("All screenshots captured successfully!");
}

main().catch((err) => {
  console.error("Error capturing screenshots:", err);
  process.exit(1);
});
