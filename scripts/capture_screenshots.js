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
  const artifactDir = "C:\\Users\\Abc\\.gemini\\antigravity\\brain\\56d58836-a2cb-45f6-a43b-bb654434ec4a\\screenshots";
  [outDir, artifactDir].forEach((dir) => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  });

  const saveScreenshots = async (name) => {
    await page.screenshot({ path: path.join(outDir, name) });
    await page.screenshot({ path: path.join(artifactDir, name) });
    console.log(`Captured ${name}`);
  };

  // 1. Desktop Hero
  await saveScreenshots("01_desktop_hero.png");

  // 2. Scroll to How It Works (User Journey)
  await page.evaluate(() => {
    const el = document.getElementById("how-it-works");
    if (el) el.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 1200));
  await saveScreenshots("02_desktop_how_it_works.png");

  // 3. Scroll to Comparisons
  await page.evaluate(() => {
    const el = document.getElementById("explore");
    if (el) el.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 1200));
  await saveScreenshots("03_desktop_comparisons.png");

  // 4. Scroll to Savings Calculator
  await page.evaluate(() => {
    const el = document.getElementById("savings");
    if (el) el.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 1200));
  await saveScreenshots("04_desktop_calculator.png");

  // 5. Scroll to Finder
  await page.evaluate(() => {
    const el = document.getElementById("finder");
    if (el) el.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 1200));
  await saveScreenshots("05_desktop_finder.png");

  // 6. Mobile Hero
  await page.setViewport({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 1200));
  await saveScreenshots("06_mobile_hero.png");

  await browser.close();
  console.log("All screenshots captured successfully!");
}

main().catch((err) => {
  console.error("Error capturing screenshots:", err);
  process.exit(1);
});
