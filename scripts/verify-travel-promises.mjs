import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';

const browser=await chromium.launch({channel:'msedge',headless:true});
const page=await browser.newPage();
const errors=[];
page.on('pageerror',error=>errors.push(error.message));
page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});

try{
  for(const width of [1440,768,390]){
    await page.setViewportSize({width,height:width===390?844:1000});
    await page.goto('http://localhost:3000',{waitUntil:'networkidle',timeout:120000});
    await page.evaluate(()=>document.fonts.ready);

    const cards=page.locator('.trust-card');
    assert.equal(await cards.count(),3);
    assert.equal(await cards.nth(0).getAttribute('aria-expanded'),'true');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));

    await cards.nth(1).click();
    await page.waitForTimeout(500);
    assert.equal(await cards.nth(0).getAttribute('aria-expanded'),'false');
    assert.equal(await cards.nth(1).getAttribute('aria-expanded'),'true');
    assert.equal(await cards.nth(1).locator('.trust-detail').evaluate(element=>getComputedStyle(element).opacity),'1');

    await cards.nth(1).click();
    assert.equal(await cards.nth(1).getAttribute('aria-expanded'),'false');
    await cards.nth(2).focus();
    await page.keyboard.press('Enter');
    assert.equal(await cards.nth(2).getAttribute('aria-expanded'),'true');

    if(width===1440||width===390){
      await page.locator('.trust-strip').screenshot({path:`review/travel-promises-${width}.png`});
    }
  }

  await page.emulateMedia({reducedMotion:'reduce'});
  await page.reload({waitUntil:'networkidle'});
  const transition=await page.locator('.trust-card').first().evaluate(element=>getComputedStyle(element).transitionDuration);
  assert.ok(transition.split(',').every(value=>parseFloat(value)===0));
  assert.deepEqual(errors,[]);
  console.log('PASS: travel promises at 1440px, 768px and 390px; mouse, keyboard and reduced motion.');
}finally{
  await browser.close();
}
