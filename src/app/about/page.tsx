import Image from 'next/image';
import {AirplaneTilt} from '@phosphor-icons/react/dist/ssr';
import {Breadcrumbs,PageIntro,ButtonLink,Steps} from '@/components/ui';
import {PartnerCarousel} from '@/components/partner-carousel';
import {partners} from '@/data/partners';

export const metadata={title:'About Space Travel',description:'Learn how Space Travel and Tourism offers personal support for journeys from Al Khobar and beyond.'};

// Replace this sample with the approved CEO photograph when it is supplied.
const leadershipPortrait='/assets/images/leadership-placeholder-v2.png';

export default function About(){
  return <>
    <Breadcrumbs items={[{label:'About'}]}/>
    <PageIntro eyebrow="SPACE TRAVEL AND TOURISM" title="Personal support. Wider horizons." text="We believe travel planning starts with understanding the person behind the journey." image="/assets/images/about-passports.jpg" alt="Traveller holding passports while preparing for a journey"/>
    <section className="container page-section">
      <div className="detail-layout">
        <div>
          <h2>A thoughtful way to travel</h2>
          <p>Space Travel brings practical assistance and clear conversations together, helping travellers explore their options and prepare for what comes next.</p>
          <p>This company introduction is proposed copy for review. The final company story, team information and credentials will be supplied by Space Travel.</p>
        </div>
        <aside className="aside-panel">
          <h2>Visit our office</h2>
          <p>Prince Faisal Bin Fahd Road, 8219, Madinat Al Umal, Al Khobar 34441, Saudi Arabia</p>
        </aside>
      </div>
    </section>
    <section className="mission-partners" id="mission-and-partners" aria-labelledby="mission-title">
      <div className="mission-stage">
        <div className="mission-portrait">
          <Image src={leadershipPortrait} alt="Sample leadership portrait to be replaced by the approved CEO photograph" fill sizes="(max-width: 800px) 100vw, 38vw" unoptimized/>
        </div>
        <svg className="mission-divider" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M35 0 C35 31 35 48 31 61 C25 79 13 88 0 100"/></svg>
        <div className="leadership-kicker"><span>LEADERSHIP PORTRAIT</span><i/></div>
        <div className="mission-route" aria-hidden="true"><span/><AirplaneTilt weight="fill"/></div>
        <article className="mission-plaque">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8 Q34 12 50 0 Q66 12 100 8 L100 92 Q66 88 50 100 Q34 88 0 92 Z"/></svg>
          <div className="mission-plaque-copy">
            <span className="eyebrow">OUR MISSION</span>
            <i aria-hidden="true"/>
            <h2 id="mission-title">Make every journey feel clear, personal and confidently supported.</h2>
            <p>We design exceptional travel experiences with care, local insight and a personal touch — so you can go further, with complete confidence.</p>
          </div>
        </article>
      </div>
      <div className="container partners-block">
        <div className="partners-heading">
          <div><span className="eyebrow">AIRLINE PARTNERS &amp; TRAVEL NETWORK</span><h2>Connected to a wider world of travel.</h2></div>
          <p>Explore a broad selection of leading regional and international airline brands. Routes and availability are confirmed during your inquiry.</p>
        </div>
        <PartnerCarousel partners={partners}/>
        <p className="partner-disclaimer">Logo display is for prototype network reference and does not by itself confirm a commercial partnership. The final approved partner list should be confirmed by Space Travel.</p>
      </div>
    </section>
    <section className="section warm">
      <div className="container"><span className="eyebrow">OUR APPROACH</span><h2>Good journeys begin with understanding.</h2><Steps steps={['Listen to your priorities','Communicate clearly','Offer practical support']}/></div>
    </section>
    <section className="section container"><h2>Let’s get to know your plans.</h2><p>Speak with Space Travel about your next journey.</p><ButtonLink href="/contact">Contact Space Travel</ButtonLink></section>
  </>;
}
