'use client';

import Image from 'next/image';
import {type CSSProperties} from 'react';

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
  return <div className="partner-carousel" style={{'--partner-count':partners.length} as CSSProperties}>
    <div className="partner-marquee" role="region" aria-label="Airline and travel brand logos" tabIndex={0}>
      {/* Equal groups include their trailing gap, so -50% lands exactly on the next first logo. */}
      <div className="partner-track">
        <PartnerSet partners={partners}/>
        <PartnerSet partners={partners} duplicate/>
      </div>
    </div>
    <div className="partner-motion-note">
      <span><i aria-hidden="true"/>A wider world of connections</span>
    </div>
  </div>;
}
