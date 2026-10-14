import type {Metadata} from 'next';
import localFont from 'next/font/local';
import {Header,Footer} from '@/components/ui';
import {MotionExperience} from '@/components/motion-experience';
import {DevRouteWarmer} from '@/components/dev-route-warmer';
import {offers,packages,serviceHref,services} from '@/data/content';
import './globals.css';
const manrope=localFont({src:'../../node_modules/@fontsource/manrope/files/manrope-latin-400-normal.woff2',variable:'--font-manrope',display:'swap'});
export const metadata:Metadata={title:{default:'Space Travel and Tourism | Thoughtful journeys',template:'%s | Space Travel'},description:'Explore flights, hotels, visa assistance, passport renewal and travel packages. Local design prototype.',robots:{index:false,follow:false},icons:{icon:'/assets/logo/space-travel.png'}};
const developmentRoutes=['/','/about','/services','/packages','/offers','/contact','/privacy-policy','/terms-and-conditions',...services.map(serviceHref),...packages.map(p=>`/packages/${p.slug}`),...offers.map(o=>`/offers/${o.slug}`)];
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" dir="ltr"><head><link rel="preload" href="/assets/models/b787.glb" as="fetch" type="model/gltf-binary" crossOrigin="anonymous" fetchPriority="low"/></head><body className={manrope.variable}>{process.env.NODE_ENV==='development'&&<DevRouteWarmer routes={developmentRoutes}/>}<MotionExperience/><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>}
