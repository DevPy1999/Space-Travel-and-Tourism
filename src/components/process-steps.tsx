'use client';

import Link from 'next/link';
import {
  ChatsCircle,
  Compass,
  AirplaneTakeoff,
  CheckCircle,
  ArrowRight,
  ArrowUpRight,
  MapPin,
} from '@phosphor-icons/react';
import {WhatsApp} from '@/components/ui';

interface StepItem {
  step: string;
  badge: string;
  title: string;
  description: string;
  perks: string[];
  icon: typeof ChatsCircle;
}

const steps: StepItem[] = [
  {
    step: '01',
    badge: 'FIRST STEP',
    title: 'Start with a simple conversation',
    description:
      'Share your destination, dates, budget, or family preferences with our dedicated travel desk via WhatsApp or visit our Al Khobar office.',
    perks: [
      'Direct WhatsApp chat with a specialist',
      'Quick response times with route advice',
      'No upfront commitments or hidden fees',
    ],
    icon: ChatsCircle,
  },
  {
    step: '02',
    badge: 'WE HANDLE DETAILS',
    title: 'We curate & verify your options',
    description:
      'Our team compares domestic and international airlines, verifies hotel properties and amenities, and prepares accurate visa checklists.',
    perks: [
      'Multi-airline routes & clear baggage rules',
      'Hand-picked hotels with transparent terms',
      'Thorough visa document review & guidance',
    ],
    icon: Compass,
  },
  {
    step: '03',
    badge: 'PEACE OF MIND',
    title: 'Wheels up with dedicated support',
    description:
      'Receive your e-tickets, hotel vouchers, and departure folders ready to go. Our team remains on standby throughout your entire journey.',
    perks: [
      'Confirmed bookings & organized travel folder',
      '24/7 emergency travel desk support',
      'Fast assistance with flight or itinerary changes',
    ],
    icon: AirplaneTakeoff,
  },
];

export function ProcessSteps() {
  return (
    <section className="section container process-section" aria-label="How we work">
      {/* Section Header */}
      <div className="process-header">
        <span className="eyebrow">A CLEARER PATH FORWARD</span>
        <h2 className="process-title">How we bring your journey together.</h2>
        <p className="process-subtitle">
          No automated confusion or fine-print surprises. Just thoughtful, personal assistance from the first question to your safe return.
        </p>
      </div>

      {/* 3 Progressive Steps Grid */}
      <div className="process-grid-wrapper">
        {/* Subtle desktop connector line */}
        <div className="process-connector" aria-hidden="true" />

        <ol className="process-grid">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.step} className="process-card">
                <div className="process-card-header">
                  <div className="process-icon-box">
                    <Icon size={28} weight="duotone" />
                  </div>
                  <span className="process-step-pill">{item.step}</span>
                </div>

                <span className="process-card-badge">{item.badge}</span>
                <h3 className="process-card-title">{item.title}</h3>
                <p className="process-card-desc">{item.description}</p>

                <ul className="process-card-perks">
                  {item.perks.map((perk, i) => (
                    <li key={i}>
                      <CheckCircle size={17} weight="fill" className="perk-check" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Bottom Conversion Action Bar */}
      <div className="process-action-bar">
        <div className="process-action-info">
          <h4>Ready to plan your next trip?</h4>
          <p>Talk to our travel team right now or schedule a consultation in Al Khobar.</p>
        </div>
        <div className="process-action-buttons">
          <WhatsApp label="Start on WhatsApp" context="planning my journey with your 3-step process" variant="pill-gold" />
          <Link href="/contact" className="pill-btn pill-btn-secondary">
            <MapPin size={18} weight="bold" />
            <span>Visit Our Office</span>
            <span className="pill-btn-icon" aria-hidden="true"><ArrowUpRight size={15} weight="bold" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProcessSteps;
