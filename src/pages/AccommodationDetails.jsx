import { useParams } from 'react-router-dom'
import { AirVent, Bath, BedDouble, Check, Coffee, Eye, Heart, MapPin, Sparkles, Sun, Trees, Tv, Users, Utensils, Waves, Wifi } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import AccommodationCard from '../components/AccommodationCard'
import EnquiryForm from '../components/EnquiryForm'
import GalleryGrid from '../components/GalleryGrid'
import ButtonLink from '../components/Button'
import { Reveal, Stagger, StaggerItem } from '../components/Motion'
import NotFound from './NotFound'
import { accommodations, getAccommodation } from '../data/accommodations'
import { addressLines, directionsUrl } from '../utils/contact'

// Map amenity keywords to icons; anything unmatched falls back to a check mark.
const amenityIcon = (name) => {
  const n = name.toLowerCase()
  if (n.includes('pool')) return Waves
  if (n.includes('wi-fi') || n.includes('wifi')) return Wifi
  if (n.includes('air')) return AirVent
  if (n.includes('bath')) return Bath
  if (n.includes('dining')) return Utensils
  if (n.includes('tea') || n.includes('coffee')) return Coffee
  if (n.includes('garden') || n.includes('veranda') || n.includes('secluded')) return Trees
  if (n.includes('deck') || n.includes('sun')) return Sun
  if (n.includes('tv')) return Tv
  if (n.includes('romantic')) return Heart
  if (n.includes('family') || n.includes('bedding') || n.includes('sitting')) return Users
  return Check
}

export default function AccommodationDetails() {
  const { slug } = useParams()
  const stay = getAccommodation(slug)
  if (!stay) return <NotFound />

  const similar = accommodations.filter((a) => a.slug !== stay.slug).slice(0, 3)
  const galleryItems = stay.gallery.map((img, i) => ({ ...img, category: stay.name, shape: i % 3 === 0 ? 'tall' : 'wide' })) // tall, wide, wide, tall → balanced columns

  return (
    <PageTransition title={stay.name} description={stay.summary} image={stay.hero}>
      <Hero image={stay.hero} eyebrow={`Accommodation · ${stay.category}`} title={stay.name} subtitle={stay.tagline} size="tall">
        <ButtonLink href="#enquire" variant="light" arrow>
          Enquire for this stay
        </ButtonLink>
      </Hero>

      {/* Overview + sticky details */}
      <section className="section">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="The stay" title={`About the ${stay.category.toLowerCase()}`} size="sm" />
            {stay.description.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08}>
                <p className={`leading-relaxed text-stone ${i === 0 ? 'lead mt-8' : 'mt-5'}`}>{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.2} className="mt-14">
              <h3 className="eyebrow text-gold-deep">Highlights</h3>
              <ul className="mt-6 space-y-4">
                {stay.highlights.map((h) => (
                  <li key={h} className="flex gap-4 border-b border-charcoal/10 pb-4">
                    <Sparkles size={18} strokeWidth={1.3} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" />
                    <span className="font-serif text-xl">{h}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <Reveal className="rounded-[3px] bg-sand-light p-8 lg:sticky lg:top-28">
              <h3 className="eyebrow text-gold-deep">Room details</h3>
              <dl className="mt-6 space-y-5">
                {[
                  { icon: Users, label: 'Capacity', value: stay.capacity.label },
                  { icon: BedDouble, label: 'Bedding', value: stay.bed },
                  { icon: Eye, label: 'Outlook', value: stay.view },
                  { icon: Sparkles, label: 'Category', value: stay.category },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-4 border-b border-charcoal/10 pb-5 last:border-0 last:pb-0">
                    <Icon size={18} strokeWidth={1.4} className="text-gold-deep" aria-hidden="true" />
                    <div>
                      <dt className="text-[0.62rem] uppercase tracking-[0.2em] text-stone">{label}</dt>
                      <dd className="font-serif text-xl">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              {stay.price && <p className="mt-6 font-serif text-2xl">{stay.price}</p>}
              <ButtonLink href="#enquire" className="mt-8 w-full" arrow>
                Check Availability
              </ButtonLink>
              <p className="mt-4 text-center text-xs text-stone">Rates and availability shared on enquiry</p>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-tight bg-sand-light">
        <div className="container-luxe">
          <SectionHeading eyebrow="Gallery" title={`Inside ${stay.name}`} size="sm" />
          <div className="mt-12">
            <GalleryGrid items={galleryItems} columns="columns-1 sm:columns-2" />
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="section">
        <div className="container-luxe">
          <SectionHeading eyebrow="Amenities" title="Thoughtfully equipped" size="sm" align="center" />
          <Stagger className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-[3px] border border-charcoal/10 bg-charcoal/10 md:grid-cols-3">
            {stay.amenities.map((a) => {
              const Icon = amenityIcon(a)
              return (
                <StaggerItem key={a} className="flex flex-col items-center gap-4 bg-ivory px-4 py-10 text-center">
                  <Icon size={26} strokeWidth={1.1} className="text-olive" aria-hidden="true" />
                  <span className="text-sm">{a}</span>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      {/* Location + enquiry */}
      <section id="enquire" className="section scroll-mt-20 bg-forest text-ivory">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Enquire"
              title={`Plan your stay in the ${stay.name.replace(/^The /, '')}`}
              tone="light"
              size="sm"
              intro="Share your dates and we’ll come back to you with availability and rates."
            />
            <Reveal delay={0.2} className="mt-12 flex gap-4 text-ivory/80">
              <MapPin size={18} strokeWidth={1.4} className="mt-1 shrink-0 text-gold-light" aria-hidden="true" />
              <div>
                <h3 className="eyebrow text-gold-light">Location</h3>
                <address className="mt-2 not-italic leading-relaxed">
                  {addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                {directionsUrl && (
                  <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-3 inline-block text-gold-light">
                    Get directions
                  </a>
                )}
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="rounded-[3px] bg-ivory p-6 text-charcoal sm:p-10 lg:col-span-7 lg:col-start-6 lg:p-12">
            <EnquiryForm
              variant="compact"
              defaults={{ category: 'Stay Booking', accommodation: stay.name }}
              labels={{ checkIn: 'Check-in Date', checkOut: 'Check-out Date', message: 'Special requests' }}
              contextLabel={stay.name}
            />
          </Reveal>
        </div>
      </section>

      {/* Similar */}
      <section className="section">
        <div className="container-luxe">
          <SectionHeading eyebrow="You may also like" title="Similar stays" size="sm" />
          <Stagger className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3" stagger={0.12}>
            {similar.map((s) => (
              <StaggerItem key={s.slug}>
                <AccommodationCard stay={s} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </PageTransition>
  )
}
