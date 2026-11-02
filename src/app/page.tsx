import Image from 'next/image';
import {
  ButtonLink,
  SectionHeading,
  PackageCard,
  OfferCard,
  InquiryPanel,
  WhatsApp,
} from '@/components/ui';
import {packages, offers} from '@/data/content';
import HeroSlider from '@/components/hero-slider';
import {ProcessSteps} from '@/components/process-steps';
import {HomeMotionContainer} from '@/components/home-motion';
import {ReviewsShowcase} from '@/components/reviews-showcase';

export const metadata = {
  title: 'Thoughtful journeys',
  description: 'Explore flights, hotels, visa assistance, passport renewal and travel packages with Space Travel and Tourism.',
};

export default function Home() {
  return (
    <HomeMotionContainer>
      <HeroSlider />

      <section className="section warm package-showcase">
        <div className="container">
          <SectionHeading eyebrow="A LITTLE INSPIRATION" title="Where will you go next?" text="A few thoughtfully imagined escapes to start the conversation." href="/packages" link="View Packages"/>
          <div className="package-grid">{packages.map(p => <PackageCard key={p.slug} item={p}/>)}</div>
          <p className="section-footnote">Illustrative packages for design review. Destinations, prices and travel dates are placeholders.</p>
        </div>
      </section>

      {/* 3-Step Travel Workflow Section */}
      <ProcessSteps />

      <section className="section why-section">
        <div className="container why-feature">
          <div className="why-photo"><Image src="/assets/images/why-travel-map.jpg" alt="Open map resting on vintage luggage ready for a journey" fill sizes="(max-width: 700px) 100vw, 50vw"/></div>
          <div className="why-panel">
            <span className="eyebrow">BEFORE YOU TRAVEL</span>
            <h2>A little preparation.<br/>A smoother journey.</h2>
            <div className="values">{[
              ['01','Check your documents','Review passport validity and destination entry requirements.'],
              ['02','Know your booking conditions','Understand baggage, changes, and cancellation terms.'],
              ['03','Prepare the essentials','Keep your itinerary, confirmations, and contact details together.'],
            ].map(([n,t,d]) => <div key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div>
            <div className="travel-checklist-action"><WhatsApp label="Ask about your trip" context="preparing my travel documents, booking conditions, and journey essentials"/></div>
          </div>
        </div>
      </section>

      <section className="section container offers-home">
        <div>
          <span className="eyebrow">TRAVEL UPDATES &amp; INFORMATION</span>
          <h2>Useful details.<br/>Clear next steps.</h2>
          <p>Explore our services and travel information, then speak with our team about options for your journey.</p>
          <p className="small muted">The airline artwork is a sample, not a current offer. Contact us for confirmed availability and fares.</p>
          <ButtonLink href="/offers" secondary>Browse travel information</ButtonLink>
        </div>
        <div className="home-flyer-grid" aria-label="Company information and sample airline artwork">
          {offers.map(o => <OfferCard key={o.slug} item={o}/>)}
        </div>
      </section>

      <ReviewsShowcase />

      <InquiryPanel variant="home" />
    </HomeMotionContainer>
  );
}
