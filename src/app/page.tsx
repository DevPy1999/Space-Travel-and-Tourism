import Image from 'next/image';
import Link from 'next/link';
import {
  ButtonLink,
  SectionHeading,
  PackageCard,
  OfferCard,
  InquiryPanel,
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

      {/* 3-Step Travel Workflow Section */}
      <ProcessSteps />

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
        <div className="offers-grid">
          {offers.map(o => <OfferCard key={o.slug} item={o}/>)}
        </div>
      </section>

      <ReviewsShowcase />

      <section className="container">
        <InquiryPanel />
      </section>
    </HomeMotionContainer>
  );
}
