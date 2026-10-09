import { chromium } from '@playwright/test';

const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const routes = ['/', '/services', '/packages', '/offers', '/about', '/contact'];
for (const route of routes) {
  try {
    await page.goto(`http://localhost:3000${route}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.evaluate(() => document.fonts.ready);
    const slug = route === '/' ? 'home' : route.replace('/', '');
    await page.screenshot({ path: `review/page-${slug}.png`, fullPage: false });
    console.log(`Saved review/page-${slug}.png`);
  } catch (e) {
    console.log(`Failed for ${route}:`, e.message);
  }
}

await browser.close();
