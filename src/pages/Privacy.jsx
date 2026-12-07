import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import { siteConfig } from '../config/siteConfig'
import { mailtoHref } from '../utils/contact'

// TODO(client): have this policy reviewed for your jurisdiction before launch.
export default function Privacy() {
  const { brand, contact, legal } = siteConfig
  return (
    <PageTransition
      title="Privacy Policy | Hotel Silk Inn, Malda"
      description={`How ${brand.name}, Malda handles personal information shared through this website.`}
    >
      <section className="bg-espresso pb-16 pt-40 text-ivory md:pb-20 md:pt-48">
        <div className="container-luxe">
          <p className="eyebrow text-gold-light">Legal</p>
          <h1 className="display-lg mt-6">Privacy Policy</h1>
          <p className="mt-6 text-sm text-ivory/70">Last updated: {legal.privacyLastUpdated}</p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container-luxe">
          <div className="max-w-3xl space-y-10 leading-relaxed text-stone [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:text-charcoal">
            <div>
              <h2>Information you share with us</h2>
              <p className="mt-4">
                When you send an enquiry through this website, we receive the details you enter, such as your name, phone number,
                email address, preferred dates, number of guests and your message. Enquiries are delivered through WhatsApp or email
                (or our enquiry service, if one is in use). This website does not store your enquiry itself.
              </p>
            </div>
            <div>
              <h2>How we use it</h2>
              <p className="mt-4">
                We use your details only to respond to your enquiry, manage your booking or event, and provide the services you request.
                We do not sell your personal information.
              </p>
            </div>
            <div>
              <h2>Third-party services</h2>
              <p className="mt-4">
                This website loads fonts and maps from third-party providers (Google Fonts and Google Maps), and
                enquiries sent via WhatsApp or email are subject to those services’ own privacy policies.
              </p>
            </div>
            <div>
              <h2>Your choices</h2>
              <p className="mt-4">
                You may ask us to access, correct or delete personal information you have shared with us at any time
                {mailtoHref() ? (
                  <>
                    {' '}by writing to{' '}
                    <a href={mailtoHref('Privacy request')} className="text-accent-ink underline">
                      {contact.email}
                    </a>
                  </>
                ) : null}
                .
              </p>
            </div>
            <p>
              <Link to="/contact" className="link-arrow text-accent-ink">
                Contact us
              </Link>
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
