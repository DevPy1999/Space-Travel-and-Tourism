import Image from 'next/image';
import {getVisibleTestimonials, testimonialConfig, type Testimonial} from '@/data/testimonials';

function Rating({value}: {value: number}) {
  return <span className="testimonial-rating" aria-label={`${value} out of 5 stars`}>{'★'.repeat(value)}</span>;
}

function Customer({testimonial}: {testimonial: Testimonial}) {
  return <div className="testimonial-customer">
    <Image src={testimonial.portrait} alt={`Fictional portrait representing ${testimonial.name}`} width={64} height={64}/>
    <span><strong>{testimonial.name}</strong><small>{testimonial.role} · {testimonial.location}</small></span>
  </div>;
}

export default function TestimonialsSection() {
  const testimonials = getVisibleTestimonials();
  const featured = testimonials.find((testimonial) => testimonial.featured);
  const supporting = testimonials.filter((testimonial) => !testimonial.featured);

  if (!featured) return null;

  return <section className="section container testimonials-section" aria-labelledby="client-experience-title">
    <div className="testimonials-intro">
      <div>
        <span className="eyebrow">THE CLIENT EXPERIENCE</span>
        <h2 id="client-experience-title">Trusted journeys.<br/>Personal experiences.</h2>
      </div>
      <div className="testimonials-intro-copy">
        <span className="testimonial-preview-label">{testimonialConfig.previewLabel}</span>
        <p>From executive business trips to family holidays and visa assistance, every journey deserves thoughtful planning and exceptional care.</p>
      </div>
    </div>

    <article className="testimonial-feature">
      <div className="testimonial-feature-image">
        <Image src="/assets/images/testimonial-corporate-travel.png" alt="Fictional corporate traveller in an international airport lounge" fill sizes="(max-width: 800px) 100vw, 55vw"/>
      </div>
      <div className="testimonial-feature-content">
        <span className="testimonial-service">{featured.service}</span>
        <Rating value={featured.rating}/>
        <blockquote>{featured.review}</blockquote>
        <Customer testimonial={featured}/>
      </div>
    </article>

    <div className="testimonial-grid" aria-label="Additional illustrative customer stories">
      {supporting.map((testimonial) => <article className="testimonial-card" key={testimonial.id}>
        <span className="testimonial-service">{testimonial.service}</span>
        <Rating value={testimonial.rating}/>
        <blockquote>{testimonial.review}</blockquote>
        <Customer testimonial={testimonial}/>
      </article>)}
    </div>
  </section>;
}
