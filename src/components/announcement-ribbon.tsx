'use client';

import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {usePathname,useRouter} from 'next/navigation';
import {ArrowRight} from '@phosphor-icons/react';
import {services,serviceHref,offers} from '@/data/content';

const featuredOffer=offers.find(offer=>offer.status==='Current'||offer.status==='Ending Soon')??offers.find(offer=>offer.status==='Company Flyer');
const messages=[
  ...services.map(service=>({text:service.name,href:serviceHref(service)})),
  ...(featuredOffer?[{text:featuredOffer.title,href:`/offers/${featuredOffer.slug}`}]:[]),
];

export function AnnouncementRibbon(){
  const pathname=usePathname();
  const router=useRouter();
  const ribbonRef=useRef<HTMLElement>(null);
  const [hovered,setHovered]=useState(false);
  useEffect(()=>{
    // Prepare every destination even before its moving link enters the viewport.
    messages.forEach(message=>router.prefetch(message.href));
  },[router]);
  useEffect(()=>{
    setHovered(false);
    const active=document.activeElement;
    if(active instanceof HTMLElement&&ribbonRef.current?.contains(active))active.blur();
  },[pathname]);
  return <section ref={ribbonRef} className="announcement-ribbon" aria-label="Travel services and updates" data-paused={hovered} onPointerEnter={event=>{if(event.pointerType==='mouse')setHovered(true)}} onPointerLeave={()=>setHovered(false)}>
    <div className="container announcement-inner">
      <span className="announcement-label">Travel updates</span>
      <div className="announcement-window" id="travel-announcements">
        <div className="announcement-track">
          {[0,1].map(copy=><div className="announcement-set" key={copy} aria-hidden={copy===1?true:undefined}>
            {messages.map(message=><Link className="announcement-message" key={message.href} href={message.href} prefetch={copy===0} onPointerEnter={()=>router.prefetch(message.href)} onFocus={()=>router.prefetch(message.href)} onClick={event=>{
              if(message.href===pathname){
                setHovered(false);
                event.currentTarget.blur();
              }
            }} tabIndex={copy===1?-1:undefined}>{message.text}</Link>)}
          </div>)}
        </div>
      </div>
      <Link className="announcement-action" href="/offers" onClick={event=>{
        if(pathname==='/offers'){
          setHovered(false);
          event.currentTarget.blur();
        }
      }}>View offers <ArrowRight size={14} aria-hidden="true"/></Link>
    </div>
  </section>;
}
