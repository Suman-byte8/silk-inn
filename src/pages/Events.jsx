import { BedDouble, Building2, ChefHat, Users } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import ButtonLink from '../components/Button'
import EnquiryForm from '../components/EnquiryForm'
import GalleryGrid from '../components/GalleryGrid'
import Img from '../components/Img'
import { Reveal, Stagger, StaggerItem } from '../components/Motion'
import { siteConfig } from '../config/siteConfig'
import { images } from '../data/images'
import { eventGallery, eventTypes, festivalSpecials } from '../data/events'

// Bento layout spans for the six event types (desktop).
const spans = ['lg:col-span-7 lg:row-span-2', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4']

const venueFacts = [
  { icon: Building2, title: 'Banquet hall', text: 'An indoor hall with chandeliers and dressed round tables.' },
  { icon: ChefHat, title: 'In-house catering', text: 'Menus from our own kitchen, with buffets for larger groups.' },
  { icon: BedDouble, title: 'Rooms for guests', text: 'Rooms and suites upstairs for your outstation guests.' },
  // TODO-SILKINN: banquet hall capacity and number of halls (siteConfig.events.capacityNote).
  { icon: Users, title: 'Guest numbers', text: siteConfig.events.capacityNote },
]

export default function Events() {
  const { events, brand } = siteConfig
  return (
    <PageTransition
      title="Banquet Hall & Event Venue in Malda | Hotel Silk Inn"
      description={`Weddings, birthdays, anniversaries, corporate meets and family functions in the banquet hall at ${brand.name}, Sunny Park, Malda.`}
      image={images.frontLightsWide}
    >
      <Hero
        image={images.frontLightsWide}
        eyebrow="Banquets & Celebrations"
        title={['Banquets & celebrations', 'at Hotel Silk Inn.']}
        subtitle="Weddings, birthdays, corporate meets and family functions, hosted in our banquet hall with in-house catering."
      >
        <ButtonLink href="#event-enquiry" variant="light" arrow>
          Plan Your Event
        </ButtonLink>
      </Hero>

      {/* Event types bento */}
      <section className="section">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Celebrate with us"
            title="Every occasion, thoughtfully hosted"
            intro="Intimate or grand, our team plans the details with you, from décor and menus to rooms for your outstation guests."
          />
          <Stagger className="mt-16 grid auto-rows-[minmax(16rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-12 md:gap-5" stagger={0.08}>
            {eventTypes.map((e, i) => (
              <StaggerItem key={e.slug} className={`group relative isolate min-h-[18rem] overflow-hidden rounded-[3px] text-ivory ${spans[i]}`}>
                <Img
                  image={e.image}
                  sizes={i === 0 ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw'}
                  className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1800ms] ease-luxe group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="flex h-full flex-col justify-end p-6 md:p-8">
                  <h3 className={`font-serif leading-none ${i === 0 ? 'text-5xl md:text-6xl' : 'text-3xl md:text-4xl'}`}>{e.title}</h3>
                  <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ivory/80">{e.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Venue facts + festival specials */}
      <section className="section bg-sand-light">
        <div className="container-luxe">
          <SectionHeading eyebrow="The venue" title="Everything for your event, in one place" align="center" />
          <Stagger className="mt-16 grid gap-px overflow-hidden rounded-[3px] border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {venueFacts.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title} className="bg-ivory p-8">
                <Icon size={24} strokeWidth={1.3} className="text-gold-deep" aria-hidden="true" />
                <h3 className="mt-6 font-serif text-2xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mx-auto mt-14 max-w-2xl text-center">
            <p className="eyebrow text-gold-deep">Festival specials</p>
            <p className="mt-4 font-serif text-2xl leading-snug md:text-3xl">
              We celebrate the festivals with you, with specials for {festivalSpecials.slice(0, -1).join(', ')} and{' '}
              {festivalSpecials.at(-1)}.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Packages (only with confirmed details) */}
      {events.packages.length > 0 && (
        <section className="section">
          <div className="container-luxe">
            <SectionHeading eyebrow="Packages" title="Event packages" />
            <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
              {events.packages.map((p) => (
                <StaggerItem key={p.name} className="rounded-[3px] border border-charcoal/10 p-8">
                  <h3 className="font-serif text-3xl">{p.name}</h3>
                  {p.price && <p className="mt-2 text-gold-deep">{p.price}</p>}
                  <p className="mt-4 text-stone">{p.description}</p>
                  {p.includes?.length > 0 && (
                    <ul className="mt-6 space-y-2 text-sm">
                      {p.includes.map((x) => (
                        <li key={x}>— {x}</li>
                      ))}
                    </ul>
                  )}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* Gallery */}
      <section className="section">
        <div className="container-luxe">
          <SectionHeading eyebrow="Event gallery" title="Celebrations, captured" />
          <div className="mt-14">
            <GalleryGrid items={eventGallery.map((img) => ({ ...img, category: 'Events', caption: img.alt }))} columns="columns-2 lg:columns-3" gap="gap-3 md:gap-5" />
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="event-enquiry" className="section scroll-mt-20 bg-accent text-charcoal">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Event enquiry"
              title="Let’s start planning"
              tone="accent"
              size="sm"
              intro="Tell us the occasion, a preferred date and how many guests you’re expecting. Our events team will be in touch."
            />
          </div>
          <Reveal delay={0.1} className="rounded-[3px] bg-ivory p-6 text-charcoal sm:p-10 lg:col-span-7 lg:col-start-6 lg:p-12">
            <EnquiryForm
              variant="contact"
              defaults={{ category: 'Private Celebration' }}
              fields={['name', 'phone', 'email', 'category', 'checkIn', 'guests', 'message']}
              labels={{ category: 'Event Type', checkIn: 'Preferred Event Date', guests: 'Expected Guests', message: 'Tell us about your event' }}
            />
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}
