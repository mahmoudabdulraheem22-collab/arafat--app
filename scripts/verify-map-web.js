const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const outDir = path.join(__dirname, '..', '.expo', 'map-verify');
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const consoleErrors = [];
  const pageErrors = [];
  const tileUrls = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(String(err)));
  page.on('response', (res) => {
    const url = res.url();
    if (url.includes('tile.openstreetmap.org') && res.status() === 200) {
      tileUrls.push(url);
    }
  });

  const url = 'http://localhost:8095/map';
  console.log('GOTO', url);
  const resp = await page.goto(url, { waitUntil: 'commit', timeout: 300000 });
  console.log('PAGE_STATUS', resp && resp.status());

  // Wait for client bundle + dynamic leaflet mount
  await page.waitForSelector('.leaflet-container', { timeout: 180000 }).catch(() => null);
  await page.waitForTimeout(5000);

  const bodyText = await page.locator('body').innerText().catch(() => '');
  const hasServerError =
    bodyText.includes('Server Error') || bodyText.includes('Unable to resolve module');
  const hasLeaflet = (await page.locator('.leaflet-container').count()) > 0;
  const hasTiles = (await page.locator('.leaflet-tile-pane img.leaflet-tile').count()) > 0;
  const hasTabs =
    bodyText.includes('مكة') ||
    bodyText.includes('مشاعر') ||
    bodyText.includes('المدينة');

  // Zoom toward 19
  if (hasLeaflet) {
    for (let i = 0; i < 8; i++) {
      await page.locator('.leaflet-control-zoom-in').click({ timeout: 5000 }).catch(() => {});
      await page.waitForTimeout(700);
    }
  }

  await page.screenshot({
    path: path.join(outDir, 'map.png'),
    fullPage: true,
  });

  const result = {
    pageStatus: resp && resp.status(),
    hasServerError,
    hasLeaflet,
    hasTiles,
    hasTabs,
    tileHits: tileUrls.length,
    sampleTiles: tileUrls.slice(0, 5),
    consoleErrors: consoleErrors.slice(0, 20),
    pageErrors: pageErrors.slice(0, 20),
    bodySnippet: bodyText.slice(0, 400),
  };

  fs.writeFileSync(path.join(outDir, 'result.json'), JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result, null, 2));
  await browser.close();
  process.exit(hasServerError || pageErrors.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
