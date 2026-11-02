'use client';

import {ChatsCircle, Compass, ShieldCheck} from '@phosphor-icons/react';
import {WhatsApp} from '@/components/ui';

interface Stage {
  number: string;
  title: string;
  description: string;
  icon: typeof ChatsCircle;
}

const stages: Stage[] = [
  {
    number: '01',
    title: 'Tell us your plans',
    description:
      'Share your destination, dates, budget, and the support you need.',
    icon: ChatsCircle,
  },
  {
    number: '02',
    title: 'Review your options',
    description:
      'Compare suitable choices with clear explanations of costs and conditions.',
    icon: Compass,
  },
  {
    number: '03',
    title: 'Prepare for departure',
    description:
      'Get help understanding confirmed arrangements and your next steps.',
    icon: ShieldCheck,
  },
];

export function ProcessSteps() {
  return (
    <section className="curated-journey-section" aria-label="Our Travel Approach">
      <div className="container curated-journey-inner">
        {/* Editorial Header */}
        <div className="curated-journey-header">
          <span className="eyebrow curated-eyebrow">HOW WE HELP</span>
          <h2 className="curated-title">Your journey, in three steps.</h2>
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

                  <h3 className="curated-stage-title">{stage.title}</h3>
                  <p className="curated-stage-desc">{stage.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Closing invitation for the travel process */}
        <div className="curated-journey-footer">
          <p>Tell us where you want to go.</p>
          <div className="curated-footer-actions">
            <WhatsApp
              label="Discuss your trip"
              context="planning my upcoming journey"
              variant="pill-gold"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProcessSteps;
