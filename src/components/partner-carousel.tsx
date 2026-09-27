import Image from 'next/image';

export type Partner={name:string;logo:string};

function PartnerSet({partners,duplicate=false}:{partners:Partner[];duplicate?:boolean}){
  return <div className="partner-set" aria-hidden={duplicate||undefined}>
    {partners.map(partner=><figure className="partner-logo" key={`${duplicate?'duplicate-':'original-'}${partner.name}`}>
      <Image src={partner.logo} alt={duplicate?'':`${partner.name} logo`} width={190} height={82}/>
      <figcaption className="sr-only">{partner.name}</figcaption>
    </figure>)}
  </div>
}

export function PartnerCarousel({partners}:{partners:Partner[]}){
  return <div className="partner-carousel">
    <div className="partner-marquee" role="region" aria-label="Airline and travel brand logos" tabIndex={0}>
      <div className="partner-track">
        <PartnerSet partners={partners}/>
        <PartnerSet partners={partners} duplicate/>
      </div>
    </div>
    <div className="partner-motion-note"><span aria-hidden="true"/>Original brand colors · continuous travel network</div>
  </div>
}
