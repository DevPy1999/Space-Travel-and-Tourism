'use client';
import {useEffect,useRef} from 'react';
import type {FlightScene} from './flight-scene';

export function CinematicFooterScene(){
  const host=useRef<HTMLDivElement>(null);
  const controller=useRef<FlightScene|null>(null);
  useEffect(()=>{
    const container=host.current;
    if(!container)return;
    let cancelled=false,started=false;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const start=async()=>{
      if(started)return;
      started=true;
      try{
        const {createFlightScene}=await import('./flight-scene');
        if(cancelled)return;
        const scene=await createFlightScene(container);
        if(cancelled){scene.dispose();return;}
        controller.current=scene;
        scene.setMotion(!reduced.matches);
      }catch{container.dataset.scene='fallback';}
    };
    const preload=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){void start();preload.disconnect();}
    },{rootMargin:'3000px'});
    preload.observe(container);
    // Prepare the model and GPU programs while the visitor is reading the
    // upper page so the live scene is ready before the footer is reached.
    let idleTimer=0;
    let idleCallback=0;
    if('requestIdleCallback'in window){
      idleCallback=window.requestIdleCallback(()=>void start(),{timeout:1800});
    }else{
      idleTimer=Number(globalThis.setTimeout(()=>void start(),700));
    }
    const onPreference=()=>controller.current?.setMotion(!reduced.matches);
    reduced.addEventListener('change',onPreference);
    return()=>{
      cancelled=true;preload.disconnect();window.clearTimeout(idleTimer);
      if(idleCallback&&'cancelIdleCallback'in window)window.cancelIdleCallback(idleCallback);
      reduced.removeEventListener('change',onPreference);controller.current?.dispose();controller.current=null;
    };
  },[]);
  return <div ref={host} className="footer-cinematic-scene" aria-hidden="true" data-scene="waiting"/>;
}
