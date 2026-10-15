'use client';

import Image from 'next/image';
import {useEffect, useState} from 'react';
import {ArrowLeft, ArrowRight} from '@phosphor-icons/react';

const slides = [
  {
    image: '/assets/images/hero-flight.jpg',
    alt: 'Airplane wing above a soft layer of clouds',
    eyebrow: 'THE JOURNEY BEGINS ABOVE THE CLOUDS',
    title: 'A wider world awaits',
    note: 'Flight inspiration',
  },
  {
    image: '/assets/images/hero-resort.jpg',
    alt: 'Tropical beach resort beside clear blue water',
    eyebrow: 'MAKE ROOM TO SLOW DOWN',
    title: 'Coastlines worth finding',
    note: 'Holiday inspiration',
  },
  {
    image: '/assets/images/hero-mountains.jpg',
    alt: 'Sunlit alpine mountains reflected in a calm lake',
    eyebrow: 'FOLLOW A NEW HORIZON',
    title: 'Nature, uninterrupted',
    note: 'Escape inspiration',
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = window.setInterval(() => setActive(current => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  const move = (direction:number) => setActive(current => (current + direction + slides.length) % slides.length);

  return <div className="hero-visual hero-slider" aria-roledescription="carousel" aria-label="Travel inspiration">
    {slides.map((slide,index) => <div className={`hero-slide${index===active?' is-active':''}`} key={slide.image} aria-hidden={index!==active}>
      <Image src={slide.image} alt={index===active?slide.alt:''} fill priority={index===0} sizes="(max-width: 700px) 100vw, 62vw"/>
      <div className="hero-caption"><span>{slide.eyebrow}</span><strong>{slide.title}</strong><span>{slide.note}</span></div>
    </div>)}
    <span className="image-index">{String(active+1).padStart(2,'0')} / {String(slides.length).padStart(2,'0')}</span>
    <div className="hero-controls">
      <button type="button" onClick={()=>move(-1)} aria-label="Previous image"><ArrowLeft size={18}/></button>
      <div className="hero-dots">{slides.map((slide,index)=><button type="button" key={slide.image} className={index===active?'is-active':''} aria-label={`Show image ${index+1}`} aria-current={index===active?true:undefined} onClick={()=>setActive(index)}/>)}</div>
      <button type="button" onClick={()=>move(1)} aria-label="Next image"><ArrowRight size={18}/></button>
    </div>
  </div>;
}
