import {Breadcrumbs, PageIntro, WhatsApp, ContactForm, LocationMap} from '@/components/ui';
import {company} from '@/data/company';

export const metadata = {
  title: 'Contact',
  description: 'Contact Space Travel and Tourism, part of Aswad Group, at Al-Mosa Center in Al Khobar for personal and corporate travel assistance.',
};

export default function Contact() {
  return <>
    <Breadcrumbs items={[{label: 'Contact'}]}/>
    <PageIntro eyebrow="WE’RE HERE TO HELP" title="A conversation is a good start." text="Tell us where you’d like to go, or what you need help with. We’ll take it from there." image="/assets/images/contact-saudi-waterfront.jpg" alt="Saudi waterfront and city skyline"/>
    <section className="container contact-layout page-section">
      <div>
        <div className="contact-methods">
          <div>
            <h3>WhatsApp</h3>
            <p>Speak with {company.representative}, {company.representativeRole.toLowerCase()}.</p>
            <WhatsApp label="Start a WhatsApp Conversation"/>
            <p className="small"><a href={`tel:+${company.mobileDigits}`}>{company.mobile}</a></p>
            <p className="small"><a href={`mailto:${company.representativeEmail}`}>{company.representativeEmail}</a></p>
          </div>
          <div>
            <h3>Call or email</h3>
            <p><a href={`tel:+${company.officePhoneDigits}`}>{company.officePhone}</a></p>
            <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
            <details className="contact-additional">
              <summary>Additional contact details</summary>
              <p>Additional office numbers<br/>{company.additionalPhones.map(phone => <span className="contact-phone-line" key={phone.digits}><a href={`tel:+${phone.digits}`}>{phone.label}</a></span>)}</p>
              <p>Alternate email<br/><a href={`mailto:${company.alternateEmail}`}>{company.alternateEmail}</a></p>
              <p>Fax: {company.fax}</p>
            </details>
          </div>
        </div>
        <section className="contact-office-block" aria-labelledby="contact-office-title">
          <div>
            <h3 id="contact-office-title">Visit our office</h3>
            <p>{company.address}</p>
            <p className="company-affiliation">{company.affiliation}</p>
            <p className="small">IATA code: <strong className="company-identifier">{company.iataCode}</strong></p>
          </div>
        </section>
        <LocationMap/>
      </div>
      <ContactForm/>
    </section>
  </>;
}
