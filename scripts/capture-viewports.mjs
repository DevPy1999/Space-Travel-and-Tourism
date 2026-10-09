import { chromium } from '@playwright/test';

const browser = await chromium.launch({ channel: 'msedge', headless: true });

for (const [w, h] of [[1920, 1080], [1536, 864], [1366, 768]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `review/viewport-${w}x${h}.png`, fullPage: false });

  const metrics = await page.evaluate(() => {
    return {
      h1Size: getComputedStyle(document.querySelector('h1')).fontSize,
      heroHeight: Math.round(document.querySelector('.hero').getBoundingClientRect().height),
      containerWidth: Math.round(document.querySelector('.container').getBoundingClientRect().width),
      bodyFontSize: getComputedStyle(document.body).fontSize,
    };
  });
  console.log(`${w}x${h} metrics:`, metrics);
}

await browser.close();
console.log('Done!');
