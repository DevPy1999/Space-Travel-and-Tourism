'use client';

import Image from 'next/image';
import Link from 'next/link';
import {useEffect, useState, useRef, useCallback} from 'react';
import {WhatsApp} from '@/components/ui';
import {ArrowUpRight, CaretLeft, CaretRight} from '@phosphor-icons/react';

export interface ServiceSlide {
  image: string;
  alt: string;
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
    image: '/assets/images/hero-service-flights.jpg',
    alt: 'Commercial passenger jet soaring above scenic sunset clouds in high definition',
    eyebrow: '01 · FLIGHT RESERVATIONS',
    titleLead: 'The right flight options,',
    titleAccent: 'with human help.',
    description: 'Compare domestic & international routes, baggage allowances and flexible fares with personal assistance.',
    serviceHref: '/services/flights',
    serviceLabel: 'Explore Flights',
    whatsappContext: 'flight bookings and reservations',
  },
  {
    image: '/assets/images/hero-service-hotels.jpg',
    alt: 'High-end luxury hotel suite bedroom overlooking panoramic evening city lights',
    eyebrow: '02 · HOTELS & STAYS',
    titleLead: 'A restful stay,',
    titleAccent: 'selected around your plans.',
    description: 'Find hand-picked accommodation options that fit your destination, family needs and preferred budget.',
    serviceHref: '/services/hotels',
    serviceLabel: 'Explore Hotels',
    whatsappContext: 'hotel accommodation options',
  },
  {
    image: '/assets/images/guidance-airport.jpg',
    alt: 'International airport terminal concourse with dramatic architectural arches and departing aircraft',
    eyebrow: '03 · VISA ASSISTANCE',
    titleLead: 'Clear guidance,',
    titleAccent: 'for your next step.',
    description: 'A clearer path through the application process. Practical support organising required documents for your destination.',
    serviceHref: '/services/visa-assistance',
    serviceLabel: 'Visa Guidance',
    whatsappContext: 'visa assistance requirements',
  },
  {
    image: '/assets/images/service-passport.jpg',
    alt: 'Burgundy passport with United Kingdom crest resting on an international travel route map with photography gear',
    eyebrow: '04 · PASSPORT RENEWAL',
    titleLead: 'Practical support,',
    titleAccent: 'for renewal preparations.',
    description: 'Understand renewal steps and prepare all essential information before contacting official passport authorities.',
    serviceHref: '/services/passport-renewal',
    serviceLabel: 'Renewal Support',
    whatsappContext: 'passport renewal preparations',
  },
  {
    image: '/assets/images/hero-service-packages.jpg',
    alt: 'Panoramic coastal resort with pristine swimming pools overlooking tranquil ocean waters',
    eyebrow: '05 · TRAVEL PACKAGES',
    titleLead: 'Thoughtful escapes,',
    titleAccent: 'with details handled.',
    description: 'Carefully curated journeys combining flights, premium stays and memorable experiences with complete peace of mind.',
    serviceHref: '/packages',
    serviceLabel: 'View Packages',
    whatsappContext: 'curated holiday travel packages',
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const startAutoPlay = useCallback((intervalMs: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    timerRef.current = setInterval(() => {
      setActive(current => (current + 1) % serviceSlides.length);
    }, intervalMs);
  }, []);

  useEffect(() => {
    // Normal interval: 5.5s; On hover: stays longer (12s) before moving continuously
    const currentInterval = isHovered ? 12000 : 5500;
    startAutoPlay(currentInterval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, startAutoPlay]);

  const handlePrev = () => {
    setActive(current => (current - 1 + serviceSlides.length) % serviceSlides.length);
    // Restart timer with appropriate duration so manual change gives full viewing time
    startAutoPlay(isHovered ? 12000 : 5500);
  };

  const handleNext = () => {
    setActive(current => (current + 1) % serviceSlides.length);
    // Restart timer with appropriate duration so manual change gives full viewing time
    startAutoPlay(isHovered ? 12000 : 5500);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const currentSlide = serviceSlides[active];

  return (
    <section 
      className="hero-editorial-wrapper" 
      aria-label="Welcome to Space Travel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-editorial-canvas">
        {/* Background Slides with smooth cross-fade */}
        <div className="hero-canvas-stage" aria-hidden="true">
          {serviceSlides.map((slide, index) => {
            const isActive = index === active;
            return (
              <div
                key={slide.image}
                className={`hero-canvas-slide${isActive ? ' is-active' : ''}`}
                aria-hidden={!isActive}
              >
                <Image
                  src={slide.image}
                  alt={isActive ? slide.alt : ''}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 1400px) 100vw, 1340px"
                  quality={90}
                  className="hero-canvas-img"
                />
              </div>
            );
          })}
          {/* Daylight directional scrim: high text contrast on the left, clear image on the right */}
          <div className="hero-canvas-scrim" />
        </div>

        {/* Left Navigation Arrow */}
        <button
          type="button"
          className="hero-nav-arrow hero-nav-prev"
          onClick={handlePrev}
          aria-label="Previous service slide"
        >
          <CaretLeft size={22} weight="bold" />
        </button>

        {/* Right Navigation Arrow */}
        <button
          type="button"
          className="hero-nav-arrow hero-nav-next"
          onClick={handleNext}
          aria-label="Next service slide"
        >
          <CaretRight size={22} weight="bold" />
        </button>

        {/* Left-Aligned Editorial Content reflecting the active service */}
        <div className="hero-canvas-content hero-copy">
          <div className="hero-pill-tag eyebrow">
            <span className="pill-dot" />
            <span>{currentSlide.eyebrow}</span>
          </div>

          <h1 className="hero-canvas-title">
            {currentSlide.titleLead}<br />
            <span>{currentSlide.titleAccent}</span>
          </h1>

          <p className="hero-canvas-desc">
            {currentSlide.description}
          </p>

          <div className="hero-canvas-actions actions">
            <Link href={currentSlide.serviceHref} className="pill-btn pill-btn-primary">
              <span>{currentSlide.serviceLabel}</span>
              <span className="pill-btn-icon" aria-hidden="true"><ArrowUpRight size={15} weight="bold" /></span>
            </Link>
            <WhatsApp
              label="Ask on WhatsApp"
              context={currentSlide.whatsappContext}
              variant="pill-navy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
