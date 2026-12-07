import { Mail, MapPin, Phone } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import EnquiryForm from '../components/EnquiryForm'
import MapSection from '../components/MapSection'
import StayFacts from '../components/StayFacts'
import { Reveal, Stagger, StaggerItem } from '../components/Motion'
import { WhatsAppIcon } from '../components/SocialIcons'
import { socialIconMap } from '../components/socialIconMap'
import { siteConfig } from '../config/siteConfig'
import { images } from '../data/images'
import { directionsUrl, fullAddress, mailtoHref, mapEmbedUrl, socialLinks, telHref, whatsappHref } from '../utils/contact'

export default function Contact() {
  const { contact, brand } = siteConfig

  const cards = [
    telHref && { icon: Phone, label: 'Call us', value: contact.phone, href: telHref },
    whatsappHref() && {
      icon: WhatsAppIcon,
      label: 'WhatsApp',
      value: 'Message us anytime',
      href: whatsappHref(`Hello ${brand.name}, I have a question.`),
      external: true,
    },
    mailtoHref() && { icon: Mail, label: 'Email', value: contact.email, href: mailtoHref() },
    { icon: MapPin, label: 'Visit', value: fullAddress, href: directionsUrl, external: true },
  ].filter(Boolean)

  return (
    <PageTransition
      title="Contact & Directions | Hotel Silk Inn, Malda"
      description={`Contact ${brand.name} in Sunny Park, Malda by phone, WhatsApp or email, get directions, or send an enquiry.`}
      image={images.receptionDesk}
    >
      <Hero image={images.receptionDesk} size="medium" eyebrow="Contact" title="We’d love to hear from you" subtitle={contact.responseNote} />

      <section className="section-tight">
        <div className="container-luxe">
          <Stagger className="grid gap-px overflow-hidden rounded-[3px] border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map(({ icon: Icon, label, value, href, external }) => {
              const inner = (
                <>
                  <Icon size={22} strokeWidth={1.3} className="text-gold-deep" aria-hidden="true" />
                  <span className="eyebrow mt-6 block text-stone">{label}</span>
                  <span className="mt-2 block break-words font-serif text-xl leading-snug md:text-2xl">{value}</span>
                </>
              )
              return (
                <StaggerItem key={label} className="bg-ivory">
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="block h-full p-8 transition-colors duration-500 hover:bg-sand-light md:p-10"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="h-full p-8 md:p-10">{inner}</div>
                  )}
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      <section className="section pt-8">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Send an enquiry"
              title="Tell us what you have in mind"
              size="sm"
              intro="Stays, events, dining or simply a question. Fill in the form and we’ll respond personally."
            />
            <Reveal delay={0.15} className="mt-12">
              <StayFacts />
            </Reveal>
            {socialLinks.length > 0 && (
              <Reveal delay={0.2} className="mt-12">
                <h3 className="eyebrow text-gold-deep">Follow along</h3>
                <ul className="mt-5 flex gap-3">
                  {socialLinks.map(({ name, url }) => {
                    const Icon = socialIconMap[name]
                    return (
                      <li key={name}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={name}
                          className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/20 transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-charcoal"
                        >
                          <Icon size={18} />
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </Reveal>
            )}
          </div>
          <Reveal delay={0.1} className="rounded-[3px] bg-sand-light p-6 sm:p-10 lg:col-span-7 lg:col-start-6 lg:p-12">
            <EnquiryForm variant="contact" />
          </Reveal>
        </div>
      </section>

      <MapSection
        title="Directions"
        intro={
          mapEmbedUrl
            ? 'Use the map, or message us and we’ll send the best route for your journey.'
            : 'Message us and we’ll send the best route for your journey.'
        }
      />
    </PageTransition>
  )
}
