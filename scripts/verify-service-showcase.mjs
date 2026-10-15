import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';

const baseURL=process.env.REVIEW_URL||'http://localhost:3000';
const browser=await chromium.launch({channel:'msedge',headless:true});
const errors=[];

async function checkPage(page,width,{touch=false}={}){
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
  await page.goto(baseURL,{waitUntil:'networkidle',timeout:120000});
  await page.evaluate(()=>document.fonts.ready);
  const showcase=page.locator('.service-showcase');
  const cards=page.locator('.service-showcase-card');
  assert.equal(await cards.count(),5);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Page overflow at ${width}px`);
  await showcase.scrollIntoViewIfNeeded();
  for(let index=0;index<5;index++)await cards.nth(index).scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>[...document.querySelectorAll('.service-showcase-card img')].every(image=>image.complete&&image.naturalWidth>0));
  assert.deepEqual(await cards.locator('img').evaluateAll(images=>images.filter(image=>!image.complete||image.naturalWidth===0).map(image=>image.src)),[]);

  const geometry=await showcase.evaluate(element=>({innerWidth,clientWidth:element.clientWidth,scrollWidth:element.scrollWidth,display:getComputedStyle(element).display,cardFlex:getComputedStyle(element.firstElementChild).flexBasis}));
  if(width>1100)assert.ok(geometry.scrollWidth<=geometry.clientWidth+1,'Desktop showcase should fit one row');
  else assert.ok(geometry.scrollWidth>geometry.clientWidth,`Smaller screens should expose a horizontal service rail: ${JSON.stringify(geometry)}`);

  const cardWidths=await cards.evaluateAll(elements=>elements.map(element=>element.getBoundingClientRect().width));
  assert.ok(Math.max(...cardWidths)-Math.min(...cardWidths)<1,'Service cards should remain equal width');

  if(touch){
    assert.equal(await cards.first().locator('.service-showcase-reveal').evaluate(element=>getComputedStyle(element).opacity),'1');
  }else{
    await cards.nth(2).hover();
    await page.waitForFunction(()=>parseFloat(getComputedStyle(document.querySelectorAll('.service-showcase-reveal')[2]).opacity)>.99);
    assert.ok(await cards.nth(2).locator('.service-showcase-reveal').evaluate(element=>parseFloat(getComputedStyle(element).opacity)>.99));
    await cards.nth(3).focus();
    await page.waitForFunction(()=>parseFloat(getComputedStyle(document.querySelectorAll('.service-showcase-reveal')[3]).opacity)>.99);
    assert.ok(await cards.nth(3).locator('.service-showcase-reveal').evaluate(element=>parseFloat(getComputedStyle(element).opacity)>.99));
  }

  if(width===1440||width===390){
    if(touch)await showcase.evaluate(element=>element.scrollTo({left:0}));
    else{await page.evaluate(()=>document.activeElement?.blur());await cards.nth(2).hover();await page.waitForTimeout(600);}
    await showcase.screenshot({path:`review/service-showcase-${width}.png`});
  }
}

try{
  for(const width of [1440,1024]){
    const page=await browser.newPage({viewport:{width,height:width===1440?1000:900}});
    await checkPage(page,width);
    await page.close();
  }

  for(const width of [768,390]){
    const context=await browser.newContext({viewport:{width,height:width===390?844:1000},hasTouch:true,isMobile:true});
    const page=await context.newPage();
    await checkPage(page,width,{touch:true});
    await context.close();
  }

  const reduced=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
  await reduced.goto(baseURL,{waitUntil:'networkidle'});
  const transition=await reduced.locator('.service-showcase-image').first().evaluate(element=>getComputedStyle(element).transitionDuration);
  assert.ok(transition.split(',').every(value=>parseFloat(value)===0));
  await reduced.close();
  assert.deepEqual(errors,[]);
  console.log('PASS: service showcase at 1440px, 1024px, 768px and 390px; hover, focus, touch rail, imagery and reduced motion.');
}finally{
  await browser.close();
}
