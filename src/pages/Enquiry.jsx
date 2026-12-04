import { useSearchParams } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import EnquiryForm from '../components/EnquiryForm'
import Img from '../components/Img'
import { Reveal } from '../components/Motion'
import { WhatsAppIcon } from '../components/SocialIcons'
import { siteConfig } from '../config/siteConfig'
import { images } from '../data/images'
import { getAccommodation } from '../data/accommodations'
import { mailtoHref, telHref, whatsappHref } from '../utils/contact'

const steps = [
  { title: 'Share your plans', text: 'Tell us your dates, who’s travelling and anything special you have in mind.' },
  { title: 'We reply personally', text: 'Our team checks availability and comes back with options and rates.' },
  { title: 'Confirm & relax', text: 'Once everything suits you, we confirm your stay and start preparing for your arrival.' },
]

export default function Enquiry() {
  const { contact, brand } = siteConfig
  const [params] = useSearchParams()
  const stay = getAccommodation(params.get('stay') ?? '')

  return (
    <PageTransition title="Booking Enquiry" description={`Send a booking or event enquiry to ${brand.name}.`} image={images.frontEntrance}>
      <Hero
        image={images.frontEntrance}
        size="medium"
        eyebrow="Booking & Enquiries"
        title="Plan your stay"
        subtitle="Share a few details and our reservations team will be in touch with availability and rates."
      />

      <section className="section">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[3px]">
                <Img image={stay?.hero ?? images.roomTimber} ratio={0.75} sizes="(min-width: 1024px) 30vw, 100vw" maxWidth={1080} className="h-full w-full object-cover" />
              </Reveal>

              <Reveal delay={0.1}>
                <h2 className="eyebrow mt-10 text-gold-deep">How it works</h2>
                <ol className="mt-6 space-y-6">
                  {steps.map((s, i) => (
                    <li key={s.title} className="flex gap-5">
                      <span className="font-serif text-3xl italic leading-none text-gold">{i + 1}</span>
                      <div>
                        <h3 className="font-serif text-xl">{s.title}</h3>
                        <p className="mt-1 text-sm text-stone">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal delay={0.15} className="mt-10 border-t border-charcoal/10 pt-8">
                <h2 className="eyebrow text-gold-deep">Prefer to talk?</h2>
                <ul className="mt-5 space-y-3 text-sm">
                  {telHref && (
                    <li>
                      <a href={telHref} className="flex items-center gap-3 hover:text-forest">
                        <Phone size={16} strokeWidth={1.5} className="text-gold-deep" aria-hidden="true" /> {contact.phone}
                      </a>
                    </li>
                  )}
                  {whatsappHref() && (
                    <li>
                      <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-forest">
                        <WhatsAppIcon size={16} className="text-gold-deep" /> Chat on WhatsApp
                      </a>
                    </li>
                  )}
                  {mailtoHref() && (
                    <li>
                      <a href={mailtoHref()} className="flex items-center gap-3 break-all hover:text-forest">
                        <Mail size={16} strokeWidth={1.5} className="text-gold-deep" aria-hidden="true" /> {contact.email}
                      </a>
                    </li>
                  )}
                </ul>
              </Reveal>
            </div>
          </aside>

          <Reveal delay={0.1} className="rounded-[3px] bg-sand-light p-6 sm:p-10 lg:col-span-7 lg:col-start-6 lg:p-14">
            <h2 className="display-sm">Your enquiry</h2>
            <p className="mt-3 mb-10 text-stone">All fields marked * are required.</p>
            <EnquiryForm
              key={stay?.slug ?? 'general'}
              variant="full"
              defaults={stay ? { category: 'Stay Booking', accommodation: stay.name } : {}}
            />
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}
