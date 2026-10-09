import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';

const browser = await chromium.launch({channel:'msedge', headless: true});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', err => errors.push(err.message));

try {
  const breakpoints = [320, 375, 390, 414, 768, 1024, 1280, 1440];

  for (const width of breakpoints) {
    await page.setViewportSize({width, height: 900});
    await page.goto('http://localhost:3000', {waitUntil: 'domcontentloaded'});
    await page.evaluate(() => document.fonts.ready);

    const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    assert.equal(hasOverflow, false, `Horizontal overflow at ${width}px!`);

    // Verify card height consistency for cards in the same grid row
    const rowHeights = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('.package-grid .package-card'));
      const rows = {};
      cards.forEach(c => {
        const top = Math.round(c.getBoundingClientRect().top);
        if (!rows[top]) rows[top] = [];
        rows[top].push(Math.round(c.getBoundingClientRect().height));
      });
      return rows;
    });

    for (const [rowTop, heights] of Object.entries(rowHeights)) {
      if (heights.length > 1) {
        const first = heights[0];
        const allSame = heights.every(h => Math.abs(h - first) <= 1);
        assert.ok(allSame, `Cards in row at top=${rowTop} must have equal height at ${width}px: ${heights}`);
      }
    }
  }

  // Edge case test: inject long text into first card
  await page.setViewportSize({width: 1440, height: 900});
  await page.goto('http://localhost:3000', {waitUntil: 'domcontentloaded'});
  await page.evaluate(() => {
    const firstTitle = document.querySelector('.package-grid .package-card:nth-child(1) .package-title a');
    if (firstTitle) firstTitle.textContent = 'Istanbul Grand Historical Peninsula, Bosphorus Cruise & Cultural Discovery';

    const firstDest = document.querySelector('.package-grid .package-card:nth-child(1) .package-destination');
    if (firstDest) firstDest.textContent = 'Republic of Türkiye & Eastern Mediterranean Coastal Region';

    const firstDesc = document.querySelector('.package-grid .package-card:nth-child(1) .package-desc');
    if (firstDesc) firstDesc.textContent = 'Full luxury transfers · 5 nights 5-star hotel accommodation with breakfast · Bosphorus private yacht tour · Guided museum visits across the old peninsula';
  });

  await page.waitForTimeout(500);
  const grid = page.locator('.package-grid').first();
  await grid.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await grid.screenshot({path: 'review/package-cards-edge-case-long-text.png'});
  console.log('Saved review/package-cards-edge-case-long-text.png');

  // Verify that even with long text, heights in the row match and footer stays aligned
  const edgeCaseCheck = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('.package-grid .package-card'));
    const heights = cards.map(c => Math.round(c.getBoundingClientRect().height));
    const footerBottoms = cards.map(c => Math.round(c.querySelector('.package-footer').getBoundingClientRect().bottom));
    const cardBottoms = cards.map(c => Math.round(c.getBoundingClientRect().bottom));
    return {
      allHeightsEqual: heights.every(h => h === heights[0]),
      heights,
      allFootersAligned: footerBottoms.every(b => b === footerBottoms[0]),
      footerBottoms,
      cardBottoms
    };
  });

  console.log('Edge case check:', edgeCaseCheck);
  assert.ok(edgeCaseCheck.allHeightsEqual, 'Cards must still have identical heights');
  assert.ok(edgeCaseCheck.allFootersAligned, 'Footers must remain aligned at bottom');

  // Test WhatsApp CTA interaction
  const waBtn = page.locator('.package-card .card-inquiry button').first();
  await waBtn.click();
  await page.waitForTimeout(500);
  const dialog = page.locator('.inquiry-dialog');
  assert.ok(await dialog.isVisible(), 'WhatsApp inquiry dialog must open');
  const closeBtn = page.locator('.inquiry-dialog .close');
  await closeBtn.click();
  await page.waitForTimeout(300);
  assert.ok(!await dialog.isVisible(), 'Dialog must close');

  console.log('ALL EDGE CASE & INTERACTION TESTS PASSED!');
} finally {
  await browser.close();
}
