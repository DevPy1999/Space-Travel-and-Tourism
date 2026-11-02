export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  headline: string;
  quote: string;
  avatar: string;
  avatarAlt: string;
  avatarInitials: string;
  haloColor: string;
  pillColor: string;
  quoteColor: string;
}

export const reviewsData: ReviewItem[] = [
  {
    id: 'kate-rogers',
    name: 'Kate Rogers',
    role: 'Creative Director · Dubai Escape',
    location: 'United Kingdom',
    rating: 5,
    headline: 'AMAZING CUSTOMER SERVICE',
    quote:
      'I needed a refund and last-minute schedule adjustment for flights and bookings that changed unexpectedly. I experienced great customer service and every question was resolved in a calm, timely manner. Truly attentive care!',
    avatar: '/assets/images/avatars/reviewer-1-daylight.webp',
    avatarAlt: 'Portrait of Kate Rogers',
    avatarInitials: 'KR',
    haloColor: '#0a2044',
    pillColor: '#bc9544',
    quoteColor: '#bc9544',
  },
  {
    id: 'tariq-mansoor',
    name: 'Dr. Tariq Mansoor',
    role: 'Executive Flight & Visa Assistance',
    location: 'Al Khobar',
    rating: 5,
    headline: 'SEAMLESS GUIDANCE & CLARITY',
    quote:
      'Navigating multi-stop flight regulations and visa requirements was becoming exhausting. Space Travel laid out the entire checklist step-by-step and answered every question with honesty. Truly the most reliable team in the region.',
    avatar: '/assets/images/avatars/reviewer-2.jpg',
    avatarAlt: 'Portrait of Dr. Tariq Mansoor',
    avatarInitials: 'TM',
    haloColor: '#0a2044',
    pillColor: '#bc9544',
    quoteColor: '#bc9544',
  },
  {
    id: 'nouf-al-otaibi',
    name: 'Nouf Al-Otaibi',
    role: 'Family Holiday to Istanbul',
    location: 'Dammam',
    rating: 5,
    headline: 'EXCEPTIONAL PERSONAL CARE',
    quote:
      'Our family travel plans required last-minute itinerary adjustments due to an unexpected conflict. The Space Travel team handled the changes calmly, transparently, and secured ideal alternative connections without any hassle.',
    avatar: '/assets/images/avatars/reviewer-3.jpg',
    avatarAlt: 'Portrait of Nouf Al-Otaibi',
    avatarInitials: 'NO',
    haloColor: '#0a2044',
    pillColor: '#bc9544',
    quoteColor: '#bc9544',
  },
  {
    id: 'marcus-vance',
    name: 'Marcus Vance',
    role: 'Red Sea & Cultural Expedition',
    location: 'Riyadh',
    rating: 5,
    headline: 'FLAWLESS FROM START TO FINISH',
    quote:
      'Whenever unexpected flight delays happen on international routes, having an actual dedicated travel specialist just a WhatsApp message away makes all the difference in the world. Responsive, reassuring, and world-class.',
    avatar: '/assets/images/avatars/reviewer-4.jpg',
    avatarAlt: 'Portrait of Marcus Vance',
    avatarInitials: 'MV',
    haloColor: '#0a2044',
    pillColor: '#bc9544',
    quoteColor: '#bc9544',
  },
];
