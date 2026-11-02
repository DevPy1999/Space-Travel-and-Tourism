'use client';
import Image from 'next/image';
import {icons} from './ui';
import type {Service} from '@/data/content';
const serviceImages:Record<Service['icon'],string>={flight:'/assets/images/service-flights.jpg',hotel:'/assets/images/service-hotels.jpg',visa:'/assets/images/service-visa.jpg',passport:'/assets/images/service-passport.jpg',package:'/assets/images/packages-resort.jpg',corporate:'/assets/images/services-terminal.jpg'};
export default function ServiceSymbol({icon}:{icon:Service['icon']}){const Icon=icons[icon];return <div className="detail-icon detail-icon--photo"><Image src={serviceImages[icon]} alt="" fill sizes="(max-width: 600px) 100vw, 35vw"/><span><Icon size={64} weight="regular"/></span></div>}
