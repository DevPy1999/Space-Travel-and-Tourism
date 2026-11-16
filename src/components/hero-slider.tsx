'use client';

import Image from 'next/image';
import Link from 'next/link';
import {useEffect, useState, useRef, useCallback} from 'react';
import {WhatsApp} from '@/components/ui';
import {company} from '@/data/company';
import {ArrowUpRight, CaretLeft, CaretRight} from '@phosphor-icons/react';

export interface ServiceSlide {
  image: string;
  alt: string;
  imagePosition: string;
  whatsappLabel?: string;
  showGroupLogo?: boolean;
  mirrorImage?: boolean;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  description: string;
  serviceHref: string;
  serviceLabel: string;
  whatsappContext: string;
}

export const serviceSlides: ServiceSlide[] = [
  {
    image: '/assets/images/hero-personal-travel-consultation-v2.png',
    alt: 'Space Travel consultant reviewing an itinerary with a business traveller, with the company logo on the office wall',
    imagePosition: 'center 50%',
    eyebrow: '01 · SPACE TRAVEL AND TOURISM',
    showGroupLogo: true,
    titleLead: 'Your travel plans.',
    titleAccent: 'Our personal attention.',
    description: `${company.affiliation}, supporting flights, hotels, holidays and corporate travel from Al Khobar.`,
    serviceHref: '/services',
    serviceLabel: 'Explore our services',
    whatsappLabel: 'Plan a trip',
    whatsappContext: 'planning my next trip with Space Travel and Tourism',
  },
  {
    image: '/assets/images/hero-service-flights.jpg',
    imagePosition: 'center 50%',
    alt: 'Commercial passenger jet soaring above scenic sunset clouds in high definition',
    eyebrow: '02 · FLIGHT RESERVATIONS',
    titleLead: 'The right flight options,',
    titleAccent: 'with human help.',
    description: 'Compare domestic & international routes, baggage allowances and flexible fares with personal assistance.',
    serviceHref: '/services/flights',
    serviceLabel: 'Explore Flights',
    whatsappContext: 'flight bookings and reservations',
  },
  {
    image: '/assets/images/hero-service-hotels.jpg',
    imagePosition: 'center 46%',
    alt: 'High-end luxury hotel suite bedroom overlooking panoramic evening city lights',
    eyebrow: '03 · HOTELS & STAYS',
    titleLead: 'A restful stay,',
    titleAccent: 'selected around your plans.',
    description: 'Find hand-picked accommodation options that fit your destination, family needs and preferred budget.',
    serviceHref: '/services/hotels',
    serviceLabel: 'Explore Hotels',
    whatsappContext: 'hotel accommodation options',
  },
  {
    image: '/assets/images/guidance-airport.jpg',
    imagePosition: 'center 42%',
    alt: 'International airport terminal concourse with dramatic architectural arches and departing aircraft',
    eyebrow: '04 · VISA ASSISTANCE',
    titleLead: 'Clear guidance,',
    titleAccent: 'for your next step.',
    description: 'A clearer path through the application process. Practical support organising required documents for your destination.',
    serviceHref: '/services/visa-assistance',
    serviceLabel: 'Visa Guidance',
    whatsappContext: 'visa assistance requirements',
  },
  {
    image: '/assets/images/service-passport.jpg',
    imagePosition: '72% 38%',
    alt: 'Burgundy passport with United Kingdom crest resting on an international travel route map with photography gear',
    eyebrow: '05 · PASSPORT RENEWAL',
    titleLead: 'Practical support,',
    titleAccent: 'for renewal preparations.',
    description: 'Understand renewal steps and prepare all essential information before contacting official passport authorities.',
    serviceHref: '/services/passport-renewal',
    serviceLabel: 'Renewal Support',
    whatsappContext: 'passport renewal preparations',
  },
  {
    image: '/assets/images/hero-service-packages.jpg',
    imagePosition: 'center 45%',
    alt: 'Panoramic coastal resort with pristine swimming pools overlooking tranquil ocean waters',
    eyebrow: '06 · TRAVEL PACKAGES',
    titleLead: 'Thoughtful escapes,',
    titleAccent: 'with details handled.',
    description: 'Carefully curated journeys combining flights, premium stays and memorable experiences with complete peace of mind.',
    serviceHref: '/packages',
    serviceLabel: 'View Packages',
    whatsappContext: 'curated holiday travel packages',
  },
  {
    image: '/assets/images/testimonial-corporate-travel.png',
    imagePosition: 'center 40%',
    mirrorImage: true,
    alt: 'Business traveller reviewing documents in an airport lounge beside his luggage',
    eyebrow: '07 · CORPORATE TRAVEL',
    titleLead: 'Your business moves.',
    titleAccent: 'We handle the journey.',
    description: 'Dedicated account executives coordinate flights, hotels and itineraries around your company’s travel requirements.',
    serviceHref: '/services/corporate-travel',
    serviceLabel: 'Explore Corporate Travel',
    whatsappLabel: 'Plan business travel',
    whatsappContext: 'corporate travel arrangements for our company',
  },
];

const reelSlides = [serviceSlides[serviceSlides.length - 1], ...serviceSlides, serviceSlides[0]];

export default function HeroSlider() {
  const [position, setPosition] = useState(1);
  const [animated, setAnimated] = useState(true);
  const busy = useRef(false);
  const [pressedArrow, setPressedArrow] = useState<number | null>(null);
  const arrowFeedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const carouselRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const [manualChange, setManualChange] = useState(0);

  const move = useCallback((direction: number) => {
    if (busy.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    busy.current = !reduced;
    setPosition(current => reduced
      ? (current - 1 + direction + serviceSlides.length) % serviceSlides.length + 1
      : current + direction);
  }, []);

  const finishTransition = useCallback(() => {
    // End clones allow the last/first pair to move in the same direction.
    // Reposition to the identical real slide without animating the reset.
    if (position === 0 || position === reelSlides.length - 1) {
      setAnimated(false);
      setPosition(position === 0 ? serviceSlides.length : 1);
    } else {
      busy.current = false;
    }
  }, [position]);

  useEffect(() => {
    if (!busy.current || !animated) return;
    // Also settle if motion preferences change during an active transition.
    const fallback = setTimeout(finishTransition, 1800);
    return () => clearTimeout(fallback);
  }, [position, animated, finishTransition]);

  useEffect(() => {
    if (animated) return;
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        setAnimated(true);
        busy.current = false;
      });
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [animated]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => move(1), 7000);
    return () => clearInterval(timer);
  }, [manualChange, move]);

  useEffect(() => () => {
    if (arrowFeedbackTimer.current !== null) clearTimeout(arrowFeedbackTimer.current);
  }, []);

  const navigate = useCallback((direction: number) => {
    if (busy.current) return;
    setPressedArrow(direction);
    if (arrowFeedbackTimer.current !== null) clearTimeout(arrowFeedbackTimer.current);
    arrowFeedbackTimer.current = setTimeout(() => setPressedArrow(null), 220);
    move(direction);
    setManualChange(current => current + 1);
  }, [move]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      const carousel = carouselRef.current;
      const target = event.target;
      if (!carousel || !(target instanceof HTMLElement)) return;
      if (target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="slider"], [role="spinbutton"], [role="tablist"], [role="menu"], [role="dialog"]')) return;
      // Page-level shortcuts apply only while the hero is visible and no other control has focus.
      if (target !== document.body && target !== document.documentElement && !carousel.contains(target)) return;
      const bounds = carousel.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      event.preventDefault();
      navigate(event.key === 'ArrowRight' ? 1 : -1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return (
    <section
      ref={carouselRef}
      tabIndex={0}
      aria-keyshortcuts="ArrowLeft ArrowRight"
      className="hero-editorial-wrapper"
      aria-label="Welcome to Space Travel"
      aria-roledescription="carousel"
      onTouchStart={event => {
        touchStartX.current = event.targetTouches[0].clientX;
        touchEndX.current = null;
      }}
      onTouchMove={event => { touchEndX.current = event.targetTouches[0].clientX; }}
      onTouchEnd={() => {
        if (touchStartX.current !== null && touchEndX.current !== null) {
          const distance = touchStartX.current - touchEndX.current;
          if (Math.abs(distance) > 40) navigate(distance > 0 ? 1 : -1);
        }
        touchStartX.current = null;
        touchEndX.current = null;
      }}
      onTouchCancel={() => {
        touchStartX.current = null;
        touchEndX.current = null;
      }}
    >
      <div className="hero-editorial-canvas">
        <div
          className="hero-reel-track"
          data-animated={animated}
          style={{transform: `translate3d(-${position * 100}%, 0, 0)`}}
          onTransitionEnd={event => {
            if (event.target === event.currentTarget && event.propertyName === 'transform') finishTransition();
          }}
        >
          {reelSlides.map((slide, index) => (
            <article
              key={`${slide.image}-${index}`}
              className={`hero-reel-slide${slide.showGroupLogo ? ' hero-reel-slide--company' : ''}`}
              aria-hidden={index !== position}
              inert={index !== position}
              aria-roledescription="slide"
              aria-label={`${(index - 1 + serviceSlides.length) % serviceSlides.length + 1} of ${serviceSlides.length}`}
            >
              <div className="hero-canvas-stage" aria-hidden="true">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 1}
                  sizes="(max-width: 1400px) 100vw, 1340px"
                  quality={90}
                  className="hero-canvas-img"
                  style={{objectPosition: slide.imagePosition, transform: slide.mirrorImage ? 'scaleX(-1)' : undefined}}
                />
                <div className="hero-canvas-scrim" />
              </div>
              {slide.showGroupLogo && (
                <a href={company.groupWebsite} className="hero-group-link" target="_blank" rel="noopener noreferrer" aria-label="Part of Aswad Group — visit group website (opens in a new tab)">
                  <span className="hero-group-label">Part of</span>
                  <Image src={company.groupLogoHero} alt="Aswad Group" width={152} height={137}/>
                </a>
              )}
              <div className="hero-canvas-content">
                <div className="hero-pill-tag eyebrow">
                  <span className="pill-dot" />
                  <span>{slide.eyebrow}</span>
                </div>
                <h1 className="hero-canvas-title">
                  {slide.titleLead}<br />
                  <span>{slide.titleAccent}</span>
                </h1>
                <p className="hero-canvas-desc">{slide.description}</p>
                <div className="hero-canvas-actions actions">
                  <Link href={slide.serviceHref} className="pill-btn pill-btn-primary">
                    <span>{slide.serviceLabel}</span>
                    <span className="pill-btn-icon" aria-hidden="true"><ArrowUpRight size={15} weight="bold" /></span>
                  </Link>
                  <WhatsApp label={slide.whatsappLabel ?? "Ask on WhatsApp"} context={slide.whatsappContext} variant="pill-navy" />
                </div>
              </div>
            </article>
          ))}
        </div>
        <button type="button" className={`hero-nav-arrow hero-nav-prev${pressedArrow === -1 ? ' is-pressed' : ''}`} onClick={() => navigate(-1)} aria-label="Previous service slide">
          <CaretLeft size={22} weight="bold" />
        </button>
        <button type="button" className={`hero-nav-arrow hero-nav-next${pressedArrow === 1 ? ' is-pressed' : ''}`} onClick={() => navigate(1)} aria-label="Next service slide">
          <CaretRight size={22} weight="bold" />
        </button>
      </div>
    </section>
  );
}
