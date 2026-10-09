'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

export function MotionExperience(){
  const pathname=usePathname();
  useEffect(()=>{
    const preference=matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup=()=>{};
    const header=document.querySelector<HTMLElement>('.site-header');
    let scrolled=false;
    let scrollFrame=0;
    const applyScroll=()=>{
      scrollFrame=0;
      const distance=Math.max(0,window.scrollY);
      const progress=Math.min(distance/280,1);
      header?.style.setProperty('--header-tint',`${Math.round((1-progress)*100)}%`);
      header?.style.setProperty('--header-shadow',String((progress*.07).toFixed(3)));
      const next=distance>24;
      if(scrolled!==next){scrolled=next;header?.classList.toggle('is-scrolled',next);}
    };
    const onScroll=()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(applyScroll);};
    window.addEventListener('scroll',onScroll,{passive:true});applyScroll();
    const setup=()=>{
      cleanup();
      const animations:Animation[]=[];
      let reveal:IntersectionObserver|null=null;
      if(!preference.matches){
        reveal=new IntersectionObserver(entries=>{
          entries.forEach(entry=>{
            if(!entry.isIntersecting)return;
            animations.push(entry.target.animate([{opacity:.4,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:600,easing:'cubic-bezier(.2,.7,.2,1)'}));
            reveal?.unobserve(entry.target);
          });
        },{threshold:.08});
        if(pathname!=='/'){
          document.querySelectorAll('main .section-heading, main .page-intro-copy, main .package-card, main .content-block').forEach(element=>reveal?.observe(element));
        }
      }
      const marqueeObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>entry.target.classList.toggle('is-offscreen',!entry.isIntersecting));});
      document.querySelectorAll('.partner-carousel').forEach(element=>marqueeObserver.observe(element));
      cleanup=()=>{reveal?.disconnect();marqueeObserver.disconnect();animations.forEach(animation=>animation.cancel());};
    };
    setup();preference.addEventListener('change',setup);
    return()=>{cleanup();preference.removeEventListener('change',setup);window.removeEventListener('scroll',onScroll);cancelAnimationFrame(scrollFrame);};
  },[pathname]);
  return null;
}
