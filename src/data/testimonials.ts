export type Testimonial = {
  id: string;
  name: string;
  role: string;
  location: string;
  service: string;
  review: string;
  rating: number;
  portrait: string;
  featured: boolean;
  isDemo: boolean;
};

/**
 * This preview is intentionally in demo mode. Keep it this way until verified
 * client feedback and usage permissions have been supplied.
 */
export const testimonialConfig = {
  mode: 'demo' as 'demo' | 'verified',
  previewLabel: 'Illustrative customer stories',
};

// Fictional preview data. Replace with verified client records before launch.
const demoTestimonials: Testimonial[] = [
  {
    id: 'ahmed-al-farisi',
    name: 'Ahmed Al-Farisi',
    role: 'Operations Director',
    location: 'Riyadh, Saudi Arabia',
    service: 'Corporate travel',
    review: 'Our team travels frequently between Riyadh, Dubai, and London. Space Travel & Tourism made coordinating flights, accommodation, and last-minute itinerary changes remarkably straightforward. Their attention to detail has made a real difference to how we manage business travel.',
    rating: 5,
    portrait: '/assets/images/testimonial-ahmed-al-farisi.png',
    featured: true,
    isDemo: true,
  },
  {
    id: 'sarah-mitchell',
    name: 'Sarah Mitchell',
    role: 'Private client',
    location: 'Dubai',
    service: 'Flight booking',
    review: 'From comparing flight options to finalizing our itinerary, everything felt effortless. The team understood exactly what we needed and made the entire booking process simple.',
    rating: 5,
    portrait: '/assets/images/testimonial-sarah-mitchell.png',
    featured: false,
    isDemo: true,
  },
  {
    id: 'omar-hassan',
    name: 'Omar Hassan',
    role: 'Private client',
    location: 'Jeddah',
    service: 'Visa assistance',
    review: 'The visa application process initially felt overwhelming, but their team explained every requirement clearly. Their guidance made preparing the documents much easier.',
    rating: 5,
    portrait: '/assets/images/testimonial-omar-hassan.png',
    featured: false,
    isDemo: true,
  },
  {
    id: 'fatima-al-salem',
    name: 'Fatima Al-Salem',
    role: 'Private client',
    location: 'Dammam',
    service: 'Family travel',
    review: 'Planning an international family holiday can be stressful. The team helped us organize our flights, hotel arrangements, and travel schedule with genuine care.',
    rating: 5,
    portrait: '/assets/images/testimonial-fatima-al-salem.png',
    featured: false,
    isDemo: true,
  },
];

export function getVisibleTestimonials() {
  return demoTestimonials.filter((testimonial) =>
    testimonialConfig.mode === 'demo' ? testimonial.isDemo : !testimonial.isDemo,
  );
}
