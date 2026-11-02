'use client';
import {useState, useEffect} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import * as Dialog from '@radix-ui/react-dialog';
import * as Dropdown from '@radix-ui/react-dropdown-menu';
import {AirplaneTilt,Bed,IdentificationBadge,IdentificationCard,SuitcaseRolling,ArrowUpRight,ArrowRight,Globe,CheckCircle,ChatsCircle,List,X,CaretDown,WhatsappLogo,ArrowsOut,Plus,MapPin,Clock,Briefcase} from '@phosphor-icons/react';
import {services,serviceHref,packages,offers,type Service,type TravelPackage,type Offer} from '@/data/content';
import {CinematicFooterScene} from '@/components/cinematic-footer-scene';
import {company, officeAddress, whatsappNumber} from '@/data/company';
export {officeAddress, whatsappNumber} from '@/data/company';
export const icons={flight:AirplaneTilt,hotel:Bed,visa:IdentificationBadge,passport:IdentificationCard,package:SuitcaseRolling,corporate:Briefcase};
export function BrandMark({className}:{className?:string}){
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 477 1051" fill="currentColor" aria-hidden="true">
      <path d="M 243.5 10.0 L 251.0 10.5 L 255.5 19.0 L 258.5 78.0 L 268.5 188.0 L 275.5 246.0 L 287.5 322.0 L 315.5 446.0 L 340.0 531.5 L 319.0 530.5 L 309.0 523.5 L 288.0 513.5 L 269.0 507.5 L 240.0 503.5 L 215.0 504.5 L 198.0 507.5 L 176.0 514.5 L 164.0 520.5 L 142.5 519.0 L 151.5 502.0 L 166.5 459.0 L 180.5 405.0 L 191.5 352.0 L 213.5 211.0 L 235.5 24.0 L 237.5 15.0 L 243.5 10.0 Z M 214.5 539.0 L 271.0 539.5 L 300.0 544.5 L 337.0 555.5 L 372.0 571.5 L 398.0 587.5 L 411.5 598.0 L 414.5 608.0 L 409.0 615.5 L 400.0 616.5 L 371.0 596.5 L 330.0 576.5 L 297.0 566.5 L 257.0 560.5 L 218.0 560.5 L 188.0 564.5 L 146.0 576.5 L 118.0 589.5 L 112.0 589.5 L 105.5 584.0 L 104.5 575.0 L 110.0 568.5 L 122.0 562.5 L 160.0 548.5 L 191.0 541.5 L 214.5 539.0 Z M 224.5 584.0 L 264.0 584.5 L 307.0 593.5 L 331.0 602.5 L 351.0 612.5 L 388.0 638.5 L 402.5 652.0 L 421.5 674.0 L 443.5 709.0 L 459.5 750.0 L 467.5 795.0 L 467.5 830.0 L 459.5 875.0 L 441.5 920.0 L 429.5 940.0 L 413.5 961.0 L 381.0 992.5 L 342.0 1017.5 L 319.0 1027.5 L 297.0 1034.5 L 254.0 1041.5 L 223.0 1041.5 L 205.0 1039.5 L 164.0 1029.5 L 121.0 1009.5 L 88.0 985.5 L 60.5 957.0 L 43.5 933.0 L 30.5 909.0 L 23.5 892.0 L 14.5 861.0 L 9.5 824.0 L 9.5 802.0 L 12.5 774.0 L 23.5 733.0 L 43.5 692.0 L 67.5 660.0 L 86.0 641.5 L 106.0 625.5 L 144.0 603.5 L 185.0 589.5 L 224.5 584.0 Z M 213.0 624.5 L 176.0 631.5 L 141.0 645.5 L 105.0 669.5 L 79.5 695.0 L 59.5 724.0 L 50.5 742.0 L 41.5 767.0 L 36.5 790.0 L 34.5 810.0 L 35.5 843.0 L 42.5 877.0 L 58.5 915.0 L 76.5 942.0 L 104.0 970.5 L 134.0 991.5 L 170.0 1007.5 L 206.0 1015.5 L 246.0 1016.5 L 285.0 1009.5 L 326.0 992.5 L 354.0 973.5 L 379.5 949.0 L 401.5 918.0 L 412.5 896.0 L 420.5 873.0 L 426.5 841.0 L 426.5 800.0 L 418.5 761.0 L 404.5 728.0 L 385.5 699.0 L 358.0 670.5 L 328.0 649.5 L 308.0 639.5 L 286.0 631.5 L 248.0 624.5 L 213.0 624.5 Z" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  );
}
export function Brand(){
  return (
    <Link href="/" className="brand" aria-label="Space Travel and Tourism home">
      <span className="brand-mark" aria-hidden="true">
        <BrandMark/>
      </span>
      <span>SPACE TRAVEL<small>AND TOURISM</small></span>
    </Link>
  );
}
export function WhatsApp({label='Ask on WhatsApp',context='general travel assistance',disabled=false,variant='default'}:{label?:string;context?:string;disabled?:boolean;variant?:'default'|'pill-navy'|'pill-gold'}){const[message,setMessage]=useState(`Hello Space Travel, I’d like to ask about ${context}.`);const openWhatsApp=()=>window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message.trim())}`,'_blank','noopener,noreferrer');return <Dialog.Root><Dialog.Trigger asChild><button className={variant === 'pill-navy' ? 'pill-btn pill-btn-secondary' : variant === 'pill-gold' ? 'pill-btn pill-btn-primary' : 'button whatsapp'} disabled={disabled}><WhatsappLogo size={20}/><span>{label}</span>{(variant === 'pill-navy' || variant === 'pill-gold') && <span className="pill-btn-icon" aria-hidden="true"><ArrowUpRight size={15} weight="bold"/></span>}</button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="overlay"/><Dialog.Content className="dialog inquiry-dialog"><Dialog.Title>Message Space Travel</Dialog.Title><Dialog.Description>Write or edit your message, then continue to WhatsApp.</Dialog.Description><label>Your message<textarea rows={5} value={message} onChange={e=>setMessage(e.target.value)} placeholder="How can we help with your journey?"/></label><p className="small muted">WhatsApp: {company.mobile}</p><button className="button whatsapp dialog-action" type="button" disabled={!message.trim()} onClick={openWhatsApp}><WhatsappLogo size={21}/>Continue to WhatsApp</button><Dialog.Close className="close" aria-label="Close WhatsApp message"><X size={24}/></Dialog.Close></Dialog.Content></Dialog.Portal></Dialog.Root>}
const nav=[['Home','/'],['Services','/services'],['Packages','/packages'],['Offers','/offers'],['About','/about'],['Contact','/contact']];
export function Header(){const path=usePathname();const[open,setOpen]=useState(false);const[locale,setLocale]=useState('English');const[scrolled,setScrolled]=useState(false);
useEffect(()=>{
  const handleScroll=()=>{
    // Separate thresholds prevent flickering near the compact breakpoint.
    setScrolled(current => current ? window.scrollY > 16 : window.scrollY > 64);
  };
  handleScroll();
  window.addEventListener('scroll', handleScroll, {passive: true});
  return ()=>window.removeEventListener('scroll', handleScroll);
},[]);
return <><header className={`site-header floating-navbar-header${scrolled?' is-scrolled':''}`}><div className={`floating-navbar-pill${scrolled?' is-scrolled':''}`}><Brand/><nav className="desktop-nav" aria-label="Main navigation">{nav.map(([n,h])=><Link key={h} href={h} aria-current={(h==='/'?path===h:path.startsWith(h))?'page':undefined}><span>{n}</span></Link>)}</nav><div className="header-actions"><Dropdown.Root><Dropdown.Trigger className="language pill-lang" aria-label="Choose language"><Globe size={18}/><span>{locale==='English'?'English':locale==='Arabic'?'العربية':'اردو'}</span><CaretDown size={12}/></Dropdown.Trigger><Dropdown.Portal><Dropdown.Content className="dropdown" align="end" sideOffset={12}><p>Language preview</p>{['English','Arabic','Urdu'].map(l=><Dropdown.Item key={l} onSelect={()=>setLocale(l)}>{l}{l===locale&&<CheckCircle size={18}/>}</Dropdown.Item>)}<small>English content only.<br/>Reviewed translations to follow.</small></Dropdown.Content></Dropdown.Portal></Dropdown.Root><div className="header-wa"><WhatsApp label="Plan a trip" variant="pill-gold"/></div><Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Trigger className="mobile-toggle" aria-label="Open navigation"><List size={26}/></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="overlay"/><Dialog.Content className="mobile-menu"><Dialog.Title>Explore Space Travel</Dialog.Title><Dialog.Description>Where would you like to go?</Dialog.Description><nav aria-label="Mobile navigation">{nav.map(([n,h])=><Link key={h} href={h} onClick={()=>setOpen(false)} aria-current={path===h?'page':undefined}>{n}<ArrowUpRight/></Link>)}</nav><WhatsApp/><Dialog.Close className="close" aria-label="Close navigation"><X size={24}/></Dialog.Close></Dialog.Content></Dialog.Portal></Dialog.Root></div></div></header></>}
export function Footer(){return <footer className="site-footer"><div className="footer-flight-stage"><CinematicFooterScene/><div className="container footer-intro"><span className="eyebrow">YOUR NEXT JOURNEY STARTS HERE</span><h2>Let’s make the world feel closer.</h2><p>Thoughtful planning, personal assistance and a real conversation whenever you are ready.</p><WhatsApp label="Start a Conversation" context="planning my next journey"/></div><span className="flight-caption">A WORLD OF POSSIBILITY</span></div><div className="container footer-grid"><div><div className="footer-brand"><Brand/></div><p>Personal travel assistance<br/>in Al Khobar.</p><p className="footer-affiliation">{company.affiliation}</p><small>Established {company.founded}<br/>IATA code: <span className="company-identifier">{company.iataCode}</span></small></div><div><h3>Explore</h3>{nav.slice(1).map(([n,h])=><Link href={h} key={h}>{n}</Link>)}</div><div><h3>Our services</h3>{services.map(s=><Link key={s.slug} href={serviceHref(s)}>{s.name}</Link>)}</div><div><h3>Let’s connect</h3><Link className="footer-contact-link" href="/contact">Contact Space Travel <ArrowUpRight size={18}/></Link><p>Call or WhatsApp<br/><a className="footer-muted" href={`tel:+${whatsappNumber}`}>{company.mobile}</a></p><p>Office telephone<br/><a className="footer-muted" href={`tel:+${company.officePhoneDigits}`}>{company.officePhone}</a></p><p>Email<br/><a className="footer-muted" href={`mailto:${company.email}`}>{company.email}</a></p><p>Office<br/><span className="footer-muted">{officeAddress}</span></p></div></div><div className="container footer-bottom"><span>© 2026 Space Travel and Tourism · Design prototype</span><div><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-and-conditions">Terms & Conditions</Link><a href="/assets/models/CREDITS.md">3D credits</a></div></div></footer>}
export function ButtonLink({href,children,secondary=false}:{href:string;children:React.ReactNode;secondary?:boolean}){return <Link className={`button ${secondary?'secondary':'primary'}`} href={href}>{children}<ArrowUpRight size={18}/></Link>}
export function SectionHeading({eyebrow,title,text,href,link}:{eyebrow:string;title:string;text?:string;href?:string;link?:string}){return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text&&<p>{text}</p>}</div>{href&&<Link className="text-link" href={href}>{link}<ArrowUpRight size={20}/></Link>}</div>}
export function ServiceCard({service:s}:{service:Service}){const Icon=icons[s.icon];return <Link className="service-card" href={serviceHref(s)}><span className="icon-box"><Icon size={32}/></span><h3>{s.name}</h3><p>{s.description}</p><span className="card-link">View Service<ArrowUpRight size={19}/></span></Link>}
const showcaseImages:Record<Service['icon'],string>={flight:'/assets/images/service-showcase-flight.jpg',hotel:'/assets/images/service-showcase-hotel.jpg',visa:'/assets/images/service-showcase-visa.jpg',passport:'/assets/images/service-showcase-passport.jpg',package:'/assets/images/service-showcase-packages.jpg',corporate:'/assets/images/services-terminal.jpg'};
export function ServiceShowcaseCard({service:s,index}:{service:Service;index:number}){const Icon=icons[s.icon];return <Link className="service-showcase-card" href={serviceHref(s)}><Image className="service-showcase-image" src={showcaseImages[s.icon]} alt="" fill sizes="(max-width: 1100px) 260px, 20vw"/><span className="service-showcase-shade"/><span className="service-showcase-icon" aria-hidden="true"><Icon size={24} weight="regular"/></span><span className="service-showcase-copy"><span className="service-showcase-index">{String(index+1).padStart(2,'0')}</span><h3>{s.name}</h3><span className="service-showcase-reveal"><span>{s.description}</span><span className="service-showcase-link">Explore service <ArrowUpRight size={17}/></span></span></span></Link>}
export function PackageCard({item:p}:{item:TravelPackage}){
  return (
    <article className="package-card">
      <Link className="package-image" href={`/packages/${p.slug}`} tabIndex={-1} aria-hidden="true">
        <Image
          src={p.image}
          alt={`${p.destination} city view`}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
        />
        <span className="photo-label">Example package</span>
      </Link>
      <div className="package-body">
        <div className="package-content">
          <div className="meta">
            <span className="package-destination">{p.country}</span>
            <span className="package-nights">
              <Clock size={14} weight="regular" aria-hidden="true" />
              {p.duration} nights
            </span>
          </div>
          <h3 className="package-title">
            <Link href={`/packages/${p.slug}`}>{p.title}</Link>
          </h3>
          <p className="package-desc">{p.inclusions.slice(0, 2).join(' · ')}</p>
          <p className="package-dates">{p.dates} · Placeholder</p>
        </div>
        <div className="package-footer">
          <div className="package-price">
            <div className="price-details">
              <span className="price-label">From</span>
              <strong className="price-figure">SAR {p.price.toLocaleString()}</strong>
              <small className="price-sub">Sample price · {p.status}</small>
            </div>
            <Link
              href={`/packages/${p.slug}`}
              className="round-link"
              aria-label={`View package: ${p.title}`}
            >
              <ArrowUpRight size={19} weight="bold" aria-hidden="true" />
            </Link>
          </div>
          <button className="sr-only" disabled>Booking unavailable in prototype</button>
          <div className="card-inquiry">
            <WhatsApp label="Ask About This Package" context={p.title} />
          </div>
        </div>
      </div>
    </article>
  );
}
export function OfferCard({item: offer}: {item: Offer}) {
  const isSample = offer.status === 'Sample Promotion';
  const isCompany = offer.status === 'Company Flyer';
  const statusLabel = isSample ? 'Sample artwork · Not a current offer' : isCompany ? 'Company information' : offer.status;
  const inquiryLabel = isSample ? 'Ask about current options' : isCompany ? 'Ask about our services' : 'Ask about this offer';
  const inquiryContext = isSample ? 'current flight options and fares' : isCompany ? 'your travel services' : `${offer.title} by ${offer.partner}`;

  return (
    <article className="offer-card" data-offer-status={offer.status}>
      <Link href={`/offers/${offer.slug}`} className="offer-thumb" aria-label={`View ${offer.partner} ${isSample ? 'sample artwork' : 'flyer'}`}>
        <Image src={offer.image} alt={`${offer.partner} ${isSample ? 'sample artwork, not a current promotion' : 'company flyer'}: ${offer.title}`} width={offer.imageWidth ?? 571} height={offer.imageHeight ?? 1024}/>
      </Link>
      <div className="offer-card-copy">
        <span className="badge">{statusLabel}</span>
        <p className="eyebrow">{offer.partner}</p>
        <h3>{offer.title}</h3>
        <p>{offer.benefit}</p>
        <p className="small muted">{isSample ? 'For reference only. Dates and fares are not confirmed.' : isCompany ? 'Contact our team for current services and availability.' : offer.endDate}</p>
        <div className="offer-actions">
          <Link className="text-link" href={`/offers/${offer.slug}`}>{isSample ? 'View sample artwork' : 'View flyer'}<ArrowUpRight size={19}/></Link>
          <WhatsApp label={inquiryLabel} context={inquiryContext} disabled={offer.status === 'Expired'}/>
        </div>
      </div>
    </article>
  );
}

const travelPromises=[
  {Icon:ChatsCircle,number:'01',title:'Personal travel assistance',summary:'A real person to help make sense of the details.',detail:'Start with a conversation, then shape the journey around what matters to you.'},
  {Icon:CheckCircle,number:'02',title:'Options around your needs',summary:'Choices considered with your priorities in mind.',detail:'Compare the useful differences clearly, without the pressure or the clutter.'},
  {Icon:Globe,number:'03',title:'Support for your journey',summary:'Guidance that stays close from plans to takeoff.',detail:'Know what comes next, what to prepare and who you can ask along the way.'},
];
export function TrustStrip(){const[active,setActive]=useState<number|null>(0);return <section className="trust-strip container" aria-labelledby="travel-promises-title"><div className="trust-intro"><span className="eyebrow">WITH YOU FROM HERE</span><h2 id="travel-promises-title">Travel, made a little lighter.</h2><p>Choose a promise to see how we help.</p></div><div className="trust-grid">{travelPromises.map(({Icon,number,title,summary,detail},index)=>{const isActive=active===index;return <button type="button" className={`trust-card${isActive?' is-active':''}`} key={title} aria-expanded={isActive} aria-controls={`travel-promise-${index}`} onClick={()=>setActive(isActive?null:index)}><span className="trust-card-top"><span className="trust-number">{number}</span><span className="trust-icon"><Icon size={26} weight="regular"/></span></span><strong>{title}</strong><span className="trust-summary">{summary}</span><span id={`travel-promise-${index}`} className="trust-detail" aria-hidden={!isActive}>{detail}</span><span className="trust-toggle" aria-hidden="true"><Plus size={16}/><span>{isActive?'Close':'Discover'}</span></span></button>})}</div></section>}
export function InquiryPanel({title='Ready to plan your next journey?',label='Ask on WhatsApp',context='my next journey',variant='default'}:{title?:string;label?:string;context?:string;variant?:'default'|'home'}){
  if (variant === 'home') {
    return (
      <section className="container home-contact-panel">
        <div className="home-contact-copy">
          <h2>{title === 'Ready to plan your next journey?' ? <>Ready to plan your next<br />journey?</> : title}</h2>
          <p>Share your destination and dates with our team.</p>
        </div>
        <WhatsApp label={label} context={context}/>
      </section>
    );
  }
  return <section className="container inquiry-panel"><div><span className="eyebrow">LET’S START A CONVERSATION</span><h2>{title === 'Ready to plan your next journey?' ? <>Ready to plan your next<br />journey?</> : title}</h2><p>Tell us what you need. We’ll help you explore the options.</p></div><div><WhatsApp label={label} context={context}/><small>Opens WhatsApp · {company.mobile}</small></div></section>}
export function Breadcrumbs({items}:{items:{label:string;href?:string}[]}){return <nav className="breadcrumbs container" aria-label="Breadcrumb"><Link href="/">Home</Link>{items.map((x,i)=><span key={i}><span aria-hidden="true">/</span>{x.href?<Link href={x.href}>{x.label}</Link>:<span aria-current="page">{x.label}</span>}</span>)}</nav>}
export function PageIntro({eyebrow,title,text,image,alt=''}:{eyebrow:string;title:string;text:string;image?:string;alt?:string}){return <section className={`page-intro container${image?' page-intro--visual':''}`}>{image&&<div className="page-intro-media"><Image src={image} alt={alt} fill sizes="(max-width: 800px) 100vw, 42vw"/></div>}<div className="page-intro-copy"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p></div></section>}
export function Steps({steps}:{steps:string[]}){return <div className="steps">{steps.map((s,i)=><div key={s}><span>{String(i+1).padStart(2,'0')}</span><h3>{s}</h3></div>)}</div>}
export function FAQ({items}:{items:Service['faqs']}){return <div className="faq">{items.map(f=><details key={f.question}><summary>{f.question}<Plus size={20}/></summary><p>{f.answer}</p></details>)}</div>}
export function PackageBrowser(){const[destination,setDestination]=useState('All destinations');const[duration,setDuration]=useState('Any duration');const list=packages.filter(p=>(destination==='All destinations'||p.destination===destination)&&(duration==='Any duration'||(duration==='Up to 5 nights'?p.duration<=5:p.duration>5)));return <><div className="filters"><label>Destination<select value={destination} onChange={e=>setDestination(e.target.value)}><option>All destinations</option>{packages.map(p=><option key={p.slug}>{p.destination}</option>)}</select></label><label>Duration<select value={duration} onChange={e=>setDuration(e.target.value)}><option>Any duration</option><option>Up to 5 nights</option><option>6 nights or more</option></select></label><button className="text-link" onClick={()=>{setDestination('All destinations');setDuration('Any duration')}}>Clear filters</button><span className="small" role="status">{list.length} example {list.length===1?'journey':'journeys'}</span></div>{list.length?<div className="package-grid">{list.map(p=><PackageCard key={p.slug} item={p}/>)}</div>:<div className="empty"><SuitcaseRolling size={36}/><h2>No matching journeys</h2><p>Try another destination or clear your filters.</p><button className="button secondary" onClick={()=>{setDestination('All destinations');setDuration('Any duration')}}>Clear filters</button></div>}</>}
export function OfferBrowser(){const[status,setStatus]=useState('All flyers');const list=status==='All flyers'?offers:offers.filter(o=>o.status===status);return <><div className="filters"><label>Flyer type<select value={status} onChange={e=>setStatus(e.target.value)}>{['All flyers','Company Flyer','Sample Promotion','Current','Ending Soon','Expired'].map(s=><option key={s}>{s}</option>)}</select></label><span className="small" role="status">{list.length} {list.length===1?'flyer':'flyers'}</span></div>{list.length?<div className="offer-grid">{list.map(o=><OfferCard key={o.slug} item={o}/>)}</div>:<div className="empty"><h2>No {status.toLowerCase()} items to display</h2><p>There are no flyers in this category yet.</p><button className="button secondary" onClick={()=>setStatus('All flyers')}>View all flyers</button></div>}<p className="notice">The layout automatically adapts for one, two, three or more flyers. Offer details must be confirmed before purchase.</p></>}
export function FlyerViewer({offer:o}:{offer:Offer}){const[zoom,setZoom]=useState(false);return <Dialog.Root onOpenChange={()=>setZoom(false)}><Dialog.Trigger className="flyer-open"><Image src={o.image} alt={`${o.partner} flyer: ${o.title}. Open the full-size viewer to read the original artwork.`} width={o.imageWidth ?? 571} height={o.imageHeight ?? 1024}/><span className="button primary"><ArrowsOut size={20}/>View Full Size</span></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="overlay"/><Dialog.Content className="dialog flyer-dialog"><div className="viewer-toolbar"><div><Dialog.Title>{o.title}</Dialog.Title><Dialog.Description>{o.status} · supplied original artwork</Dialog.Description></div><button className="button secondary" onClick={()=>setZoom(!zoom)}>{zoom?'Fit to screen':'Zoom in'}</button><Dialog.Close className="icon-button" aria-label="Close flyer"><X size={24}/></Dialog.Close></div><div className={`flyer-scroll ${zoom?'zoomed':''}`}><Image src={o.image} alt={`${o.partner} original flyer: ${o.title}`} width={o.imageWidth ?? 571} height={o.imageHeight ?? 1024}/></div></Dialog.Content></Dialog.Portal></Dialog.Root>}
export function ContactForm(){return <form className="contact-form" onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);const message=[`Hello Space Travel, my name is ${data.get('name')}.`,`I’m interested in ${data.get('service')}.`,String(data.get('message')),`My mobile number is ${data.get('phone')}.`,data.get('email')?`My email is ${data.get('email')}.`:'' ].filter(Boolean).join('\n\n');window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer')}}><span className="eyebrow">A LITTLE ABOUT YOUR PLANS</span><h2>How can we help?</h2><p>Complete the form and continue the conversation in WhatsApp.</p><div className="form-grid"><label>Full name<input name="name" autoComplete="name" required placeholder="Your full name"/></label><label>Mobile number<input name="phone" type="tel" autoComplete="tel" required pattern="[+]?[0-9][0-9 ]{6,19}" placeholder="+966 ..." title="Enter your phone number using digits, spaces and an optional leading +"/></label><label>Email <span>(optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com"/></label><label>Service of interest<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(s=><option key={s.slug}>{s.name}</option>)}</select></label></div><label>Message<textarea name="message" rows={4} required minLength={10} placeholder="Tell us your destination, dates and what you need help with."/></label><p className="small muted">Please don’t include passport copies or other sensitive documents.</p><label className="consent"><input name="consent" type="checkbox" required/><span>I have read the <Link href="/privacy-policy">privacy notice</Link>.</span></label><button className="button whatsapp" type="submit"><WhatsappLogo size={21}/>Send via WhatsApp<ArrowRight size={18}/></button></form>}
export function LocationMap(){const query=encodeURIComponent(company.mapAddress);return <div className="location-card"><a className="map-snapshot" href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noreferrer" aria-label="Open Space Travel office location in Google Maps"><span className="map-road map-road-1"/><span className="map-road map-road-2"/><span className="map-road map-road-3"/><span className="map-area map-area-1">Madinat Al Umal</span><span className="map-area map-area-2">Prince Faisal Bin Fahd Road</span><span className="map-marker"><MapPin size={30}/><strong>Space Travel</strong></span></a><div><span className="map-pin"><MapPin size={24}/></span><p><strong>Space Travel and Tourism</strong><br/>{officeAddress}</p><a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noreferrer">Open in Google Maps<ArrowUpRight size={18}/></a></div></div>}


