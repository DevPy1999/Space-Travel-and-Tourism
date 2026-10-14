import {chromium} from '@playwright/test';
const browser=await chromium.launch({channel:'msedge',headless:true});
const page=await browser.newPage({viewport:{width:390,height:844}});
page.on('console',m=>{if(m.type()==='error')console.log('CONSOLE:',m.text())});page.on('pageerror',e=>console.log('ERROR:',e.message));
await page.goto('http://localhost:3000',{waitUntil:'networkidle'});await page.screenshot({path:'review/home-mobile-viewport.png'});
await page.goto('http://localhost:3000/packages',{waitUntil:'networkidle'});console.log(await page.locator('.filters').innerText());console.log(await page.locator('select').count());
await browser.close();
