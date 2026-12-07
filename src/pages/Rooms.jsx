import { Check } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import ButtonLink from '../components/Button'
import EnquiryForm from '../components/EnquiryForm'
import { Reveal, Stagger, StaggerItem } from '../components/Motion'
import { WhatsAppIcon } from '../components/SocialIcons'
import { siteConfig } from '../config/siteConfig'
import { images } from '../data/images'
import { roomTypes, stayIncludes } from '../data/rooms'
import { whatsappHref } from '../utils/contact'

export default function Rooms() {
  const { brand, stay } = siteConfig
  const wa = whatsappHref(`Hello ${brand.name}, I would like to check room availability.`)

  const policies = [
    { label: 'Check-in', value: `From ${stay.checkIn}` },
    { label: 'Check-out', value: `By ${stay.checkOut}` },
    { label: 'ID proof', value: 'Valid photo ID is required for all adult guests.' },
    { label: 'Primary guest', value: 'The guest making the booking must be 18 or older.' },
  ]

  return (
    <PageTransition
      title="Rooms & Suites in Malda | Hotel Silk Inn"
      description="AC rooms and suites at Hotel Silk Inn, Sunny Park, Malda, with free breakfast, free Wi-Fi, room service and a 24-hour front desk."
      image={images.heroFacade}
    >
      {/* TODO-SILKINN: swap the hero for a room photo once available. */}
      <Hero
        image={images.heroFacade}
        imagePosition="18% center"
        eyebrow="Rooms & Suites"
        title={['Comfortable rooms', 'in central Malda.']}
        subtitle="Air-conditioned rooms and suites in Sunny Park, with free breakfast and free Wi-Fi."
      >
        <ButtonLink href="#room-enquiry" variant="light" arrow>
          Check Availability
        </ButtonLink>
        {wa && (
          <ButtonLink href={wa} variant="glass" icon={WhatsAppIcon}>
            WhatsApp Us
          </ButtonLink>
        )}
      </Hero>

      {/* Room categories */}
      <section className="section">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Your room"
            title="Spacious, clean and modern"
            intro="Choose from air-conditioned rooms and suites. Some rooms have balconies, and some come with a kitchen."
          />
          <Stagger className="mt-16 grid gap-6 md:grid-cols-3" stagger={0.1}>
            {roomTypes.map(({ title, icon: Icon, text, features }) => (
              <StaggerItem key={title} className="flex flex-col rounded-[3px] border border-charcoal/10 bg-sand-light p-8 md:p-10">
                <Icon size={28} strokeWidth={1.2} className="text-gold-deep" aria-hidden="true" />
                <h3 className="mt-6 font-serif text-3xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-stone">{text}</p>
                <ul className="mt-6 space-y-2 border-t border-charcoal/10 pt-6 text-sm">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <Check size={15} strokeWidth={1.6} className="shrink-0 text-gold-deep" aria-hidden="true" /> {f}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Included with every stay */}
      <section className="section bg-sand-light">
        <div className="container-luxe">
          <SectionHeading eyebrow="Every stay includes" title="The essentials, taken care of" align="center" />
          <Stagger as="ul" className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[3px] border border-charcoal/10 bg-charcoal/10 sm:grid-cols-4 lg:grid-cols-7" stagger={0.06}>
            {stayIncludes.map(({ icon: Icon, label }) => (
              <StaggerItem as="li" key={label} className="flex flex-col items-center gap-4 bg-ivory px-4 py-8 text-center">
                <Icon size={24} strokeWidth={1.3} className="text-gold-deep" aria-hidden="true" />
                <span className="font-serif text-lg leading-tight">{label}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Policies */}
      <section className="section">
        <div className="container-luxe grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Before you arrive" title="Hotel policies" size="sm" />
          </div>
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <dl className="divide-y divide-charcoal/10 border-y border-charcoal/10">
              {policies.map((p) => (
                <div key={p.label} className="grid gap-2 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
                  <dt className="font-serif text-2xl">{p.label}</dt>
                  <dd className="text-stone sm:pt-1">{p.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Enquiry */}
      <section id="room-enquiry" className="section scroll-mt-20 bg-accent text-charcoal">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Book your stay"
              title="Check availability"
              tone="accent"
              size="sm"
              intro="Tell us your dates and how many guests. Our front desk will reply with availability and rates."
            />
            {wa && (
              <Reveal delay={0.2} className="mt-10">
                <ButtonLink href={wa} variant="dark" icon={WhatsAppIcon}>
                  Ask on WhatsApp
                </ButtonLink>
              </Reveal>
            )}
          </div>
          <Reveal delay={0.1} className="rounded-[3px] bg-ivory p-6 text-charcoal sm:p-10 lg:col-span-7 lg:col-start-6 lg:p-12">
            <EnquiryForm
              variant="compact"
              defaults={{ category: 'Stay Booking' }}
              labels={{ checkIn: 'Check-in Date', checkOut: 'Check-out Date', message: 'Special requests' }}
              contextLabel="Room booking"
            />
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}
