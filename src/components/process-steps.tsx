'use client';

import Link from 'next/link';
import {ArrowUpRight, ChatsCircle, Compass, ShieldCheck} from '@phosphor-icons/react';
import {WhatsApp} from '@/components/ui';

interface Stage {
  number: string;
  tag: string;
  title: string;
  description: string;
  icon: typeof ChatsCircle;
}

const stages: Stage[] = [
  {
    number: '01',
    tag: 'DISCOVERY',
    title: 'We listen first.',
    description:
      'Share your destination, dates, and what matters to you. A dedicated specialist shapes the options without automated pressure or commitments.',
    icon: ChatsCircle,
  },
  {
    number: '02',
    tag: 'CURATION',
    title: 'Details curated & verified.',
    description:
      'Routes compared, baggage rules clarified, accommodations vetted, and accurate visa checklists prepared with meticulous human care.',
    icon: Compass,
  },
  {
    number: '03',
    tag: 'PEACE OF MIND',
    title: 'With you until return.',
    description:
      'Confirmed bookings and digital vouchers delivered ready to fly, with our specialist team on standby whenever plans evolve.',
    icon: ShieldCheck,
  },
];

export function ProcessSteps() {
  return (
    <section className="curated-journey-section container" aria-label="Our Travel Approach">
      {/* Editorial Header */}
      <div className="curated-journey-header">
        <span className="eyebrow curated-eyebrow">A CLEARER PATH FORWARD</span>
        <h2 className="curated-title">How thoughtful travel comes together.</h2>
        <p className="curated-subtitle">
          No automated confusion or hidden surprises. Just personal, attentive planning from your first idea to your safe return.
        </p>
      </div>

      {/* Horizontal Minimalist Timeline Track */}
      <div className="curated-timeline-track">
        <div className="curated-timeline-connector" aria-hidden="true" />

        <div className="curated-stages-grid">
          {stages.map((stage) => {
            const Icon = stage.icon;
            return (
              <div key={stage.number} className="curated-stage-item">
                <div className="curated-stage-top">
                  <span className="curated-stage-num">{stage.number}</span>
                  <div className="curated-stage-icon">
                    <Icon size={22} weight="duotone" />
                  </div>
                </div>

                <div className="curated-stage-divider" aria-hidden="true" />

                <span className="curated-stage-tag">{stage.tag}</span>
                <h3 className="curated-stage-title">{stage.title}</h3>
                <p className="curated-stage-desc">{stage.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quiet, elegant footer concierge line */}
      <div className="curated-journey-footer">
        <p>Every journey begins with a conversation.</p>
        <div className="curated-footer-actions">
          <WhatsApp
            label="Speak with a Travel Specialist"
            context="planning my upcoming journey"
            variant="pill-gold"
          />
          <Link href="/about" className="curated-learn-link">
            <span>Learn about our approach</span>
            <ArrowUpRight size={15} weight="bold" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProcessSteps;
