import Image from 'next/image';
import {Breadcrumbs,PageIntro,ButtonLink,Steps} from '@/components/ui';
import {PartnerCarousel} from '@/components/partner-carousel';
import {partners} from '@/data/partners';
import {company} from '@/data/company';

export const metadata={title:'About Space Travel',description:'Meet Space Travel and Tourism, part of Aswad Group, offering personal travel support from Al Khobar. IATA code 71 20027 5.'};

const leadershipPortrait='/assets/images/leadership-enhanced.webp';

export default function About(){
  return <>
    <Breadcrumbs items={[{label:'About'}]}/>
    <PageIntro eyebrow="SPACE TRAVEL AND TOURISM" title="Personal support. Wider horizons." text="We believe travel planning starts with understanding the person behind the journey." image="/assets/images/about-passports.jpg" alt="Traveller holding passports while preparing for a journey"/>
    <section className="container page-section about-approach" aria-labelledby="about-approach-title">
      <div className="about-approach-photo">
        <Image src="/assets/images/traveller-window.jpg" alt="Aircraft wing viewed through a cabin window" fill sizes="(max-width: 800px) 100vw, 45vw"/>
      </div>
      <div className="about-approach-copy">
        <span className="eyebrow">DETAILS HANDLED. POSSIBILITY AHEAD.</span>
        <h2 id="about-approach-title">A thoughtful way to travel</h2>
        <p>Travel should feel exciting before it feels complicated. Space Travel brings practical assistance and clear conversations together, helping you explore your options and prepare for what comes next.</p>
        <p>Space Travel and Tourism is part of {company.groupName}. From our Al Khobar office, we help with flight bookings, hotel reservations, holiday packages, corporate travel and visa assistance.</p><p className="company-credentials">IATA code <strong className="company-identifier">{company.iataCode}</strong></p>
        <aside className="about-approach-office">
          <h3>Visit our office</h3>
          <p>{company.address}</p>
        </aside>
      </div>
    </section>
    <section className="section container company-history" aria-labelledby="company-history-title">
      <div className="company-history-copy" data-reveal>
        <span className="eyebrow">OUR HISTORY</span>
        <span className="company-history-year" aria-hidden="true">{company.founded}</span>
        <h2 id="company-history-title">A journey that began in {company.founded}.</h2>
        <p>Incorporated in {company.founded}, Space Travel is a fully Saudi-owned enterprise and part of Aswad Group. Our work spans corporate and leisure travel, alongside meetings, incentives, conferences and events.</p>
        <p>Customised travel routes, knowledgeable travel advisors and dedicated account executives bring individual and corporate travel requirements together.</p>
      </div>
      <aside className="group-affiliation-card" data-reveal aria-labelledby="group-affiliation-title">
        <a href={company.groupWebsite} className="group-logo-link" target="_blank" rel="noopener noreferrer" aria-label="Visit Aswad Group website (opens in a new tab)">
          <Image src={company.groupLogo} alt="Aswad Group" width={152} height={137} className="group-affiliation-logo"/>
        </a>
        <span className="eyebrow">OUR GROUP</span>
        <h3 id="group-affiliation-title">{company.affiliation}</h3>
        <p>A Saudi-owned travel company within the Aswad family of businesses.</p>
        <blockquote>“One stop shop for all your travel needs.”</blockquote>
        <a href={company.groupUrl} className="text-link" target="_blank" rel="noopener noreferrer">Space Travel at Aswad Group <span aria-hidden="true">↗</span></a>
      </aside>
    </section>
    <section className="mission-partners" id="mission-and-partners" aria-labelledby="mission-title">
      <div className="mission-stage">
        <div className="mission-portrait">
          <Image src={leadershipPortrait} alt="Engineer Hazem Fayez Aswad, Founder and Chairman of Aswad Group" fill sizes="(max-width: 800px) 100vw, 38vw"/>
        </div>
        <svg className="mission-divider" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M35 0 C35 31 35 48 31 61 C25 79 13 88 0 100"/></svg>
        <div className="leadership-identity">
          <strong>Engineer Hazem<br/>Fayez Aswad</strong>
          <span>Founder &amp; Chairman<br/>Aswad Group</span>
        </div>
        <article className="mission-plaque">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 8 Q34 12 50 0 Q66 12 100 8 L100 92 Q66 88 50 100 Q34 88 0 92 Z"/>
          </svg>
          <div className="mission-plaque-copy">
            <span className="eyebrow">OUR MISSION</span>
            <i aria-hidden="true"/>
            <h2 id="mission-title">To be the leading travel company through premier services and innovative options.</h2>
            <p>Customised travel plans for individual requirements, with dedicated account executives for corporate clients. One stop shop for all your travel needs.</p>
          </div>
        </article>
      </div>
      <section className="container about-vision" aria-labelledby="vision-title">
        <div className="about-vision-panel" data-reveal>
          <div className="about-vision-heading">
            <span className="eyebrow">OUR VISION</span>
            <h2 id="vision-title">Anticipate needs.<br/><span>Respond with care.</span></h2>
            <div className="vision-path" aria-hidden="true"><i/><span/><i/></div>
          </div>
          <div className="about-vision-statement">
            <p>To anticipate and act upon the needs of our customers and partners by responding with high-quality service.</p>
            <span className="vision-signature">For our customers &amp; partners</span>
          </div>
        </div>
      </section>
      <div className="container partners-block">
        <div className="partners-heading">
          <div><span className="eyebrow">AIRLINE PARTNERS &amp; TRAVEL NETWORK</span><h2 id="partners-title">Connected to a wider world of travel.</h2></div>
          <p>Explore a broad selection of leading regional and international airline brands. Routes and availability are confirmed during your inquiry.</p>
        </div>
        <PartnerCarousel partners={partners}/>
        <p className="partner-disclaimer">Logo display is for prototype network reference and does not by itself confirm a commercial partnership. The final approved partner list should be confirmed by Space Travel.</p>
      </div>
    </section>
    <section className="section warm">
      <div className="container" data-reveal><span className="eyebrow">OUR APPROACH</span><h2>Good journeys begin with understanding.</h2><Steps steps={['Listen to your priorities','Communicate clearly','Offer practical support']}/></div>
    </section>
    <section className="section container" data-reveal><h2>Let’s get to know your plans.</h2><p>Speak with Space Travel about your next journey.</p><ButtonLink href="/contact">Contact Space Travel</ButtonLink></section>
  </>;
}
