'use client';
import {useEffect,useRef,useState} from 'react';
import type {FlightScene} from './flight-scene';

export function CinematicFooterScene(){
  const host=useRef<HTMLDivElement>(null);
  const controller=useRef<FlightScene|null>(null);
  const [paused,setPaused]=useState(false);
  const pausedRef=useRef(false);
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
        scene.setMotion(!reduced.matches&&!pausedRef.current);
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
    const onPreference=()=>controller.current?.setMotion(!reduced.matches&&!pausedRef.current);
    reduced.addEventListener('change',onPreference);
    return()=>{
      cancelled=true;preload.disconnect();window.clearTimeout(idleTimer);
      if(idleCallback&&'cancelIdleCallback'in window)window.cancelIdleCallback(idleCallback);
      reduced.removeEventListener('change',onPreference);controller.current?.dispose();controller.current=null;
    };
  },[]);
  return <>
    <div ref={host} className="footer-cinematic-scene" aria-hidden="true" data-scene="waiting"/>
    <button className="flight-motion-toggle" type="button" aria-pressed={paused} onClick={()=>{
      const next=!paused;pausedRef.current=next;setPaused(next);
      controller.current?.setMotion(!next&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
    }}><svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">{paused?<path d="M3 1 11 6 3 11Z"/>:<path d="M2 1h3v10H2zM7 1h3v10H7z"/>}</svg>{paused?'Play flight':'Pause flight'}</button>
  </>;
}
