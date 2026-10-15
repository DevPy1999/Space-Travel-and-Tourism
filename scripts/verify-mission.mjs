import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';

const baseURL=process.env.REVIEW_URL||'http://localhost:3000';
const output='review/leadership-and-logo-experiment';
await mkdir(output,{recursive:true});
const browser=await chromium.launch({channel:'msedge',headless:true});
const report={url:`${baseURL}/about#mission-and-partners`,viewports:[],motion:[],errors:[]};

try{
  const page=await browser.newPage();
  page.on('pageerror',error=>report.errors.push(error.message));
  page.on('response',response=>{if(response.status()>=400)report.errors.push(`${response.status()} ${response.url()}`);});
  await page.goto(`${baseURL}/about`,{waitUntil:'networkidle',timeout:120000});
  await page.evaluate(()=>document.fonts.ready);

  for(const width of [1440,1024,768,390,320]){
    await page.setViewportSize({width,height:1000});
    await page.locator('#mission-and-partners').scrollIntoViewIfNeeded();
    await page.locator('.mission-portrait img').evaluate(img=>img.decode());
    await page.locator('.partner-marquee').scrollIntoViewIfNeeded();
    await page.evaluate(async()=>{await Promise.all([...document.images].map(img=>img.decode()));});
    await page.mouse.move(0,0);
    const geometry=await page.evaluate(()=>{
      const plaque=document.querySelector('.mission-plaque').getBoundingClientRect();
      const copy=document.querySelector('.mission-plaque-copy').getBoundingClientRect();
      const track=document.querySelector('.partner-track');
      const sets=[...track.children].map(el=>el.getBoundingClientRect());
      const logos=[...track.children[0].children].map(el=>el.getBoundingClientRect());
      const marquee=document.querySelector('.partner-marquee').getBoundingClientRect();
      return {
        width:innerWidth,scrollWidth:document.documentElement.scrollWidth,
        brokenImages:[...document.images].filter(img=>!img.complete||!img.naturalWidth).map(img=>img.src),
        textInsidePlaque:copy.left>=plaque.left&&copy.right<=plaque.right&&copy.top>=plaque.top+plaque.height*.08&&copy.bottom<=plaque.bottom-plaque.height*.08,
        paragraphSize:getComputedStyle(document.querySelector('.mission-plaque-copy p')).fontSize,
        setWidths:sets.map(rect=>rect.width),marqueeWidth:marquee.width,
        internalGap:logos[1].left-logos[0].right,
        seamGap:sets[1].left-logos.at(-1).right,
        duration:track.getAnimations()[0].effect.getTiming().duration,
      };
    });
    assert.ok(geometry.scrollWidth<=width,`Horizontal overflow at ${width}`);
    assert.deepEqual(geometry.brokenImages,[]);
    assert.ok(geometry.textInsidePlaque,`Text escapes gold panel at ${width}`);
    assert.ok(parseFloat(geometry.paragraphSize)>=12);
    assert.ok(Math.abs(geometry.setWidths[0]-geometry.setWidths[1])<.01);
    assert.ok(geometry.setWidths[0]>=geometry.marqueeWidth,'Each repeated set must cover the viewport');
    assert.ok(Math.abs(geometry.internalGap-geometry.seamGap)<.01,'Unequal gap at repeat boundary');
    report.viewports.push(geometry);

    // Compare the duplicate first logo just before reset with the original just after.
    const seam=await page.locator('.partner-track').evaluate(async track=>{
      const animation=track.getAnimations()[0];
      const duration=animation.effect.getTiming().duration;
      animation.pause();
      animation.currentTime=duration-1;
      const before=track.children[1].firstElementChild.getBoundingClientRect().left;
      animation.currentTime=duration+1;
      const after=track.children[0].firstElementChild.getBoundingClientRect().left;
      animation.currentTime=0;
      animation.play();
      return {before,after,displacement:after-before};
    });
    assert.ok(Math.abs(seam.displacement)<.1,`Visible reset jump at ${width}`);
    report.motion.push({width,seam,pxPerSecond:geometry.setWidths[0]/(geometry.duration/1000)});
    if([1440,768,390].includes(width)){
      await page.locator('#mission-and-partners').screenshot({path:`${output}/section-${width}.png`,style:'header,.skip-link{visibility:hidden!important}'});
    }
  }

  await page.setViewportSize({width:1440,height:1000});
  await page.locator('.partner-marquee').scrollIntoViewIfNeeded();
  await page.mouse.move(0,0);
  // Settle the viewport resize and scroll before measuring animation-only work.
  await page.evaluate(()=>new Promise(resolve=>{let frames=0;function settle(){if(++frames===10)resolve();else requestAnimationFrame(settle);}requestAnimationFrame(settle);}));
  const cdp=await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  const beforeMetrics=await cdp.send('Performance.getMetrics');
  report.frameSample=await page.locator('.partner-track').evaluate(track=>new Promise(resolve=>{
    const samples=[];
    function sample(time){
      samples.push({time,x:new DOMMatrixReadOnly(getComputedStyle(track).transform).m41});
      if(samples.length<120){requestAnimationFrame(sample);return;}
      const elapsed=samples.at(-1).time-samples[0].time;
      const speeds=samples.slice(1).map((value,index)=>(samples[index].x-value.x)*1000/(value.time-samples[index].time));
      resolve({frames:samples.length,elapsed,pxPerSecond:(samples[0].x-samples.at(-1).x)*1000/elapsed,minSpeed:Math.min(...speeds),maxSpeed:Math.max(...speeds),maxFrameInterval:Math.max(...samples.slice(1).map((value,index)=>value.time-samples[index].time))});
    }
    requestAnimationFrame(sample);
  }));
  const afterMetrics=await cdp.send('Performance.getMetrics');
  const metric=(values,name)=>values.metrics.find(item=>item.name===name).value;
  report.animationLayouts=metric(afterMetrics,'LayoutCount')-metric(beforeMetrics,'LayoutCount');
  assert.ok(report.frameSample.pxPerSecond>25&&report.frameSample.pxPerSecond<27,'Unexpected animation speed');
  assert.equal(report.animationLayouts,0,'Animation caused layout work');

  await page.locator('.partner-marquee').hover();
  assert.equal(await page.locator('.partner-track').evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
  await page.mouse.move(0,0);
  await page.locator('.partner-marquee').focus();
  assert.equal(await page.locator('.partner-track').evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
  await page.getByRole('button',{name:'Pause logos',exact:true}).click();
  assert.equal(await page.locator('.partner-track').evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
  await page.getByRole('button',{name:'Resume logos',exact:true}).click();
  assert.equal(await page.locator('.partner-track').evaluate(el=>getComputedStyle(el).animationPlayState),'running');
  report.pauseControls='Hover, keyboard focus, explicit pause and resume passed';

  await page.emulateMedia({reducedMotion:'reduce'});
  for(const width of [1440,768,390,320]){
    await page.setViewportSize({width,height:1000});
    const reduced=await page.locator('.partner-carousel').evaluate(carousel=>({
      animations:carousel.querySelector('.partner-track').getAnimations().length,
      duplicateHidden:getComputedStyle(carousel.querySelector('[aria-hidden=true].partner-set')).display==='none',
      allLogosVisible:[...carousel.querySelector('.partner-set').children].every(el=>{const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth;}),
      overflow:document.documentElement.scrollWidth>innerWidth,
    }));
    assert.equal(reduced.animations,0);
    assert.ok(reduced.duplicateHidden&&reduced.allLogosVisible&&!reduced.overflow);
    if(width===390)await page.locator('#mission-and-partners').screenshot({path:`${output}/reduced-motion-390.png`,style:'header,.skip-link{visibility:hidden!important}'});
  }
  report.reducedMotion='Static grid exposes all 12 brands at desktop, tablet and mobile sizes';
  assert.deepEqual(report.errors,[]);
  await writeFile(`${output}/verification.json`,JSON.stringify(report,null,2));
  console.log(JSON.stringify(report,null,2));
}finally{
  await browser.close();
}
