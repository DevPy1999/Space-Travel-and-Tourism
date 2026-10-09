import Image from 'next/image';
import Link from 'next/link';
import {
  ButtonLink,
  WhatsApp,
  TrustStrip,
  SectionHeading,
  ServiceShowcaseCard,
  PackageCard,
  OfferCard,
  InquiryPanel,
} from '@/components/ui';
import {services, packages, offers} from '@/data/content';
import HeroSlider from '@/components/hero-slider';
import {HomeMotionContainer} from '@/components/home-motion';

export default function Home() {
  return <HomeMotionContainer>
    <section className="hero container">
      <div className="hero-copy">
        <span className="eyebrow"><span className="gold-line"/>YOUR JOURNEY, PERSONALLY SUPPORTED</span>
        <h1>Travel with<br/>confidence,<br/><span>wherever you go.</span></h1>
        <p>Flights, hotels, visa assistance, passport renewal and holiday packages — supported by a team that is ready to help.</p>
        <div className="actions"><ButtonLink href="/services">Explore Services</ButtonLink><WhatsApp/></div>
        <div className="hero-note"><span>From the first question<br/>to your next destination.</span><span className="mini-rule"/><span>Personal support.<br/>More peace of mind.</span></div>
      </div>
      <HeroSlider/>
    </section>

    <TrustStrip/>

    <section className="section container home-service-section">
      <SectionHeading eyebrow="TRAVEL, MADE MORE PERSONAL" title="Every journey starts somewhere." text="One team to help you take the next step." href="/services" link="Explore our services"/>
      <div className="service-showcase" aria-label="Travel services">{services.map((s,index) => <ServiceShowcaseCard key={s.slug} service={s} index={index}/>)}</div>
    </section>

    <section className="journey-editorial">
      <div className="container journey-editorial-grid">
        <div className="journey-editorial-copy">
          <span className="editorial-number">02</span>
          <span className="eyebrow">THE SPACE BETWEEN PLANS AND TAKEOFF</span>
          <h2>Details handled.<br/>Possibility ahead.</h2>
          <p>Travel should feel exciting before it feels complicated. We help bring the practical pieces into focus, so the journey itself has room to breathe.</p>
          <Link className="text-link light-link" href="/about">Our approach <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="journey-collage" aria-label="Travel inspiration">
          <div className="journey-photo journey-photo-main"><Image src="/assets/images/traveller-window.jpg" alt="Traveller looking through an aircraft window" fill sizes="(max-width: 700px) 100vw, 42vw"/></div>
          <div className="journey-photo journey-photo-small"><Image src="/assets/images/passport-boarding.jpg" alt="Passport and boarding pass prepared for a journey" fill sizes="(max-width: 700px) 45vw, 20vw"/></div>
          <div className="journey-photo journey-photo-small"><Image src="/assets/images/hotel-room.jpg" alt="Warm, restful hotel room" fill sizes="(max-width: 700px) 45vw, 20vw"/></div>
        </div>
      </div>
    </section>

    <section className="section warm package-showcase">
      <div className="container">
        <SectionHeading eyebrow="A LITTLE INSPIRATION" title="Where will you go next?" text="A few thoughtfully imagined escapes to start the conversation." href="/packages" link="View Packages"/>
        <div className="package-grid">{packages.map(p => <PackageCard key={p.slug} item={p}/>)}</div>
        <p className="section-footnote">Illustrative packages for design review. Destinations, prices and travel dates are placeholders.</p>
      </div>
    </section>

    <section className="section container offers-home">
      <div>
        <span className="eyebrow">OFFERS & FLYERS</span>
        <h2>Good journeys.<br/>New possibilities.</h2>
        <p>Explore the latest flyer format and find the details that matter.</p>
        <p className="small muted">The company flyer is shown as supplied. The airline promotion remains a design sample pending verification.</p>
        <ButtonLink href="/offers" secondary>View Offers</ButtonLink>
      </div>
      <div className="home-flyer-grid">{offers.slice(0,3).map(offer=><OfferCard key={offer.slug} item={offer}/>)}</div>
    </section>

    <section className="section why-section">
      <div className="container why-feature">
        <div className="why-photo"><Image src="/assets/images/why-travel-map.jpg" alt="Open map resting on vintage luggage ready for a journey" fill sizes="(max-width: 700px) 100vw, 50vw"/></div>
        <div className="why-panel">
          <span className="eyebrow">WHY SPACE TRAVEL</span>
          <h2>A human touch,<br/>at every step.</h2>
          <div className="values">{[
            ['01','We listen first','Your priorities shape the options we explore together.'],
            ['02','Clarity comes naturally','Straightforward conversations about your choices and next steps.'],
            ['03','You have someone to ask','Personal assistance as you prepare for your journey.'],
          ].map(([n,t,d]) => <div key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div>
          <Link className="text-link light-link" href="/about">About Space Travel <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>

    <section className="section container stories-section">
      <div className="stories-intro">
        <span className="eyebrow">TRAVELLER STORIES</span>
        <h2>The experience, in their words.</h2>
        <p>These sample stories show the intended testimonial design. Replace them with verified customer feedback before the website goes live.</p>
      </div>
      <div className="story-grid" aria-label="Sample customer stories">
        {[
          ['Aisha R.','Family trip inquiry · Al Khobar','They helped us turn a long list of questions into a clear plan. The conversation felt calm, personal and easy to follow.'],
          ['Omar K.','Flight assistance · Dammam','I could compare the options without feeling rushed. Every condition was explained before I decided what suited my journey.'],
          ['Sana M.','Visa guidance · Riyadh','The document checklist gave me a practical place to begin and helped me understand what I still needed to confirm.'],
        ].map(([name,meta,quote],index)=><article className={`story-card story-card-${index+1}`} key={name}>
          <span className="sample-label">Sample review · Prototype copy</span>
          <span className="quote-mark" aria-hidden="true">“</span>
          <blockquote>{quote}</blockquote>
          <div className="story-author"><strong>{name}</strong><span>{meta}</span></div>
        </article>)}
      </div>
    </section>

    <InquiryPanel label="Start a WhatsApp Conversation"/>
  </HomeMotionContainer>;
}
