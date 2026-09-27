import Image from 'next/image';
import missionEarth from '../../../public/assets/images/mission-earth.webp';
import {Breadcrumbs,PageIntro,ButtonLink,Steps} from '@/components/ui';
import {PartnerCarousel} from '@/components/partner-carousel';
import {partners} from '@/data/partners';

export const metadata={title:'About Space Travel'};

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
          <h2>Company information</h2>
          <p>Tourism licence: To be provided</p>
          <p>Commercial registration: To be provided</p>
        </aside>
      </div>
    </section>
    <section className="mission-partners" id="mission-and-partners" aria-labelledby="mission-title">
      <div className="mission-stage container">
        <figure className="mission-visual">
          <span className="eyebrow mission-visual-kicker">A WORLD OF POSSIBILITY</span>
          <div className="mission-planet">
            <div className="mission-atmosphere" aria-hidden="true"/>
            <Image className="mission-earth" src={missionEarth} alt="Earth seen from space, with a softly illuminated atmosphere over Africa, Europe and the Arabian Peninsula" sizes="(max-width: 600px) 90vw, (max-width: 900px) 480px, 560px"/>
            <div className="mission-orbit mission-orbit--outer" aria-hidden="true"/>
            <div className="mission-orbit mission-orbit--inner" aria-hidden="true"/>
          </div>
          <figcaption className="mission-visual-caption"><span aria-hidden="true"/>Wider horizons. A personal journey.</figcaption>
        </figure>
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
