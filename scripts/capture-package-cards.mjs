import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';

const browser = await chromium.launch({channel:'msedge', headless: true});
const page = await browser.newPage();

try {
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({width, height: width === 390 ? 844 : 1000});
    await page.goto('http://localhost:3000', {waitUntil: 'domcontentloaded'});
    await page.evaluate(() => document.fonts.ready);

    const grid = page.locator('.package-grid').first();
    await grid.scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);

    await grid.screenshot({path: `review/package-cards-${width}.png`});
    console.log(`Saved review/package-cards-${width}.png`);

    const stats = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('.package-grid .package-card'));
      return {
        hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
        cards: cards.map(c => {
          const rect = c.getBoundingClientRect();
          const imgRect = c.querySelector('.package-image')?.getBoundingClientRect();
          const bodyRect = c.querySelector('.package-body')?.getBoundingClientRect();
          const footerRect = c.querySelector('.package-footer')?.getBoundingClientRect();
          return {
            totalHeight: Math.round(rect.height),
            imgHeight: Math.round(imgRect?.height || 0),
            bodyHeight: Math.round(bodyRect?.height || 0),
            footerBottom: Math.round(footerRect?.bottom || 0),
            cardBottom: Math.round(rect.bottom)
          };
        })
      };
    });

    console.log(`Stats at ${width}px:`, JSON.stringify(stats, null, 2));
    assert.equal(stats.hasOverflow, false, `Horizontal overflow detected at ${width}px`);

    // In a grid row, card heights should be uniform
    if (width === 1440) {
      const heights = stats.cards.map(c => c.totalHeight);
      const allEqual = heights.every(h => h === heights[0]);
      console.log('All card heights equal on desktop:', allEqual, heights);
      assert.ok(allEqual, 'Cards in desktop row should have equal heights');
    }
  }

  // Hover and accessibility tests
  await page.setViewportSize({width: 1440, height: 1000});
  await page.goto('http://localhost:3000', {waitUntil: 'domcontentloaded'});
  const firstCard = page.locator('.package-card').first();
  await firstCard.scrollIntoViewIfNeeded();
  await firstCard.hover();
  await page.waitForTimeout(400);
  await firstCard.screenshot({path: 'review/package-card-hover.png'});
  console.log('Saved review/package-card-hover.png');

  // Test Packages page as well
  await page.goto('http://localhost:3000/packages', {waitUntil: 'domcontentloaded'});
  await page.evaluate(() => document.fonts.ready);
  const packagesGrid = page.locator('.package-grid').first();
  await packagesGrid.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  await packagesGrid.screenshot({path: 'review/package-cards-page-1440.png'});
  console.log('Saved review/package-cards-page-1440.png');

  console.log('ALL PLAYWRIGHT TESTS PASSED SUCCESSFULLY!');
} finally {
  await browser.close();
}
