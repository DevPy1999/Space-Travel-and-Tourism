import {Breadcrumbs,PageIntro,ServiceCard,Steps,InquiryPanel,TrustStrip,LocationMap,WhatsApp} from '@/components/ui';
import {services, additionalTravelServices} from '@/data/content';
import {company} from '@/data/company';

export const metadata={title:'Our services',description:'Explore flights, hotels, corporate travel, holiday packages, car rentals, insurance and travel assistance from Space Travel and Tourism.'};

export default function Services(){
  return <>
    <Breadcrumbs items={[{label:'Services'}]}/>
    <PageIntro eyebrow="PERSONAL SUPPORT, PRACTICAL SOLUTIONS" title="Wherever you’re headed, start here." text="Choose the support you need. We’ll help you understand your options and move forward with confidence." image="/assets/images/services-terminal.jpg" alt="Travellers moving through a bright modern airport terminal"/>
    <section className="container page-section"><div className="service-grid service-overview-grid">{services.map(s=><ServiceCard key={s.slug} service={s}/>)}</div></section>
    <section className="section additional-travel-section" aria-labelledby="additional-travel-title">
      <div className="container">
        <div className="section-heading"><div><span className="eyebrow">MORE FOR YOUR JOURNEY</span><h2 id="additional-travel-title">One stop for your travel needs.</h2><p>Bring the details together with support tailored to your trip.</p></div></div>
        <div className="additional-travel-grid">
          {additionalTravelServices.map(service=><article className="additional-travel-card" data-reveal key={service.title}><h3>{service.title}</h3><p>{service.description}</p></article>)}
        </div>
        <div className="additional-travel-action" data-reveal><WhatsApp label="Discuss your travel requirements" context="additional travel arrangements"/></div>
      </div>
    </section>
    <section className="section guidance-section"><div className="container guidance-content" data-reveal><span className="eyebrow">SIMPLY, TOGETHER</span><h2>A little guidance goes a long way.</h2><Steps steps={['Tell us what you need','Explore your options','Receive personal assistance']}/></div></section>
    <section className="section container service-location"><div data-reveal><span className="eyebrow">VISIT US IN AL KHOBAR</span><h2>Plan your journey face to face.</h2><p>{company.address}</p></div><LocationMap/></section>
    <TrustStrip/>
    <InquiryPanel title="Not sure where to start?"/>
  </>;
}
