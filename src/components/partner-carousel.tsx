'use client';

import Image from 'next/image';
import {type CSSProperties,useState} from 'react';

export type Partner={name:string;logo:string};

function PartnerSet({partners,duplicate=false}:{partners:Partner[];duplicate?:boolean}){
  return <div className="partner-set" aria-hidden={duplicate||undefined}>
    {partners.map(partner=><figure className="partner-logo" key={partner.name}>
      <Image src={partner.logo} alt="" width={190} height={82} loading="eager"/>
      <figcaption>{partner.name}</figcaption>
    </figure>)}
  </div>;
}

export function PartnerCarousel({partners}:{partners:Partner[]}){
  const [paused,setPaused]=useState(false);

  return <div className="partner-carousel" data-paused={paused} style={{'--partner-count':partners.length} as CSSProperties}>
    <div className="partner-marquee" role="region" aria-label="Airline and travel brand logos" tabIndex={0}>
      {/* Equal groups include their trailing gap, so -50% lands exactly on the next first logo. */}
      <div className="partner-track">
        <PartnerSet partners={partners}/>
        <PartnerSet partners={partners} duplicate/>
      </div>
    </div>
    <div className="partner-motion-note">
      <span><i aria-hidden="true"/>A wider world of connections</span>
      <button className="partner-motion-toggle" type="button" aria-pressed={paused} onClick={()=>setPaused(value=>!value)}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">{paused?<path d="M3 1 11 6 3 11Z"/>:<path d="M2 1h3v10H2zM7 1h3v10H7z"/>}</svg>
        {paused?'Resume logos':'Pause logos'}
      </button>
    </div>
  </div>;
}
