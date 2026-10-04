import {chromium} from '@playwright/test';

const browser=await chromium.launch({channel:'msedge',headless:true});
const errors=[];

for(const width of [1440,390]){
  const height=width===390?844:1000;
  const page=await browser.newPage({viewport:{width,height}});
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
  await page.goto('http://localhost:3000',{waitUntil:'networkidle',timeout:120000});
  await page.waitForTimeout(900);
  const skipTop=await page.locator('.skip-link').evaluate(element=>getComputedStyle(element).top);
  if(Number.parseFloat(skipTop)>=0)throw Error(`Skip link is visible without focus at ${width}px`);
  await page.screenshot({path:`review/header-motion-${width}.png`});
  const footer=page.locator('.site-footer');
  await footer.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);

  const metrics=await footer.evaluate(element=>{
    const links=[...element.querySelectorAll('a')];
    const canvas=element.querySelector('canvas');
    return {
      canvasPresent:Boolean(canvas),
      canvasWidth:canvas?.width??0,
      canvasHeight:canvas?.height??0,
      minimumLinkFont:Math.min(...links.map(link=>Number.parseFloat(getComputedStyle(link).fontSize))),
      overflow:document.documentElement.scrollWidth>window.innerWidth+1
    };
  });

  if(!metrics.canvasPresent||metrics.canvasWidth===0||metrics.canvasHeight===0)throw Error(`Three.js footer did not render at ${width}px`);
  if(metrics.minimumLinkFont<13)throw Error(`Footer link text is too small at ${width}px`);
  if(metrics.overflow)throw Error(`Horizontal overflow at ${width}px`);
  await footer.screenshot({path:`review/footer-motion-${width}.png`});
  await page.close();
}

await browser.close();
if(errors.length)throw Error(JSON.stringify(errors));
console.log('PASS: animated footer rendered at desktop and mobile widths with readable links and no horizontal overflow.');
