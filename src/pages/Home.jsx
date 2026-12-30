import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AirVent, ArrowRight, Coffee, ConciergeBell, HeartHandshake, MapPin, SquareParking, UtensilsCrossed, Wifi } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import EventBanner from '../components/EventBanner'
import Hero from '../components/Hero'
import ButtonLink from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import Lightbox from '../components/Lightbox'
import ReviewsStrip from '../components/ReviewsStrip'
import MapSection from '../components/MapSection'
import CTASection from '../components/CTASection'
import Img from '../components/Img'
import { ImageReveal, ParallaxImage, Reveal, Stagger, StaggerItem } from '../components/Motion'
import { siteConfig } from '../config/siteConfig'
import { images } from '../data/images'
import { eventTypes } from '../data/events'
import { galleryPreview } from '../data/gallery'

const pillars = [
  {
    icon: MapPin,
    title: 'Central location',
    text: 'In Sunny Park, a short walk from Ghorapir Bazar, with Malda Airport and Malda Town station close by.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Food people come back for',
    text: 'Indian and Chinese favourites in the restaurant, and drinks with a view at the rooftop bar.',
  },
  {
    icon: HeartHandshake,
    title: 'Warm, personal service',
    text: 'A 24-hour front desk and a team guests praise again and again in their reviews.',
  },
]

const roomAmenities = [
  { icon: Coffee, label: 'Free breakfast' },
  { icon: Wifi, label: 'Free Wi-Fi' },
  { icon: AirVent, label: 'Air conditioning' },
  { icon: SquareParking, label: 'Parking' },
  { icon: ConciergeBell, label: 'Room service' },
]

function Welcome() {
  return (
    <section className="section overflow-hidden">
      <div className="container-luxe grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-6">
          <ImageReveal image={images.frontLightsTall} sizes="(min-width: 1024px) 45vw, 100vw" ratio={1.2} className="aspect-[5/6] rounded-[3px]" />
          <Reveal delay={0.4} className="absolute -bottom-10 -right-2 hidden w-[42%] border-[10px] border-ivory sm:block lg:-right-12">
            <Img image={images.receptionDesk} sizes="20vw" ratio={1.25} maxWidth={768} className="aspect-[4/5] w-full object-cover" />
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <SectionHeading
            eyebrow={`Welcome to ${siteConfig.brand.name}`}
            title={
              <>
                A comfortable stay, <em className="text-accent-ink">right in town.</em>
              </>
            }
          />
          <Reveal delay={0.15}>
            <p className="lead mt-7 text-stone">
              {siteConfig.brand.name} sits in Sunny Park, in the centre of Malda town. Guests come for spacious, clean rooms, return
              for the food, and remember the warm, attentive staff.
            </p>
          </Reveal>
          <Reveal delay={0.25} className="mt-10">
            <ButtonLink to="/about" variant="outline" arrow>
              Discover Our Story
            </ButtonLink>
          </Reveal>
        </div>
      </div>

      <div className="container-luxe mt-28 lg:mt-36">
        <Stagger className="grid gap-10 border-t border-charcoal/10 pt-12 md:grid-cols-3 md:gap-12">
          {pillars.map(({ icon: Icon, title, text }) => (
            <StaggerItem key={title} className="flex gap-5">
              <Icon size={22} strokeWidth={1.2} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-2xl">{title}</h3>
                <p className="mt-2 text-[0.95rem] text-stone">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function RoomsTeaser() {
  return (
    <section className="section bg-sand-light">
      <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Rooms & Suites"
            title="Spacious, clean and modern"
            intro="Air-conditioned rooms and suites, some with balconies and some with a kitchen."
          />
          <Reveal delay={0.2} className="mt-10">
            <Link to="/rooms" className="link-arrow text-accent-ink">
              Explore Rooms <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <Stagger as="ul" className="grid grid-cols-2 gap-px overflow-hidden rounded-[3px] border border-charcoal/10 bg-charcoal/10 sm:grid-cols-3 lg:col-span-7 lg:col-start-6" stagger={0.07}>
          {roomAmenities.map(({ icon: Icon, label }) => (
            <StaggerItem as="li" key={label} className="flex flex-col gap-4 bg-ivory p-6 md:p-8">
              <Icon size={22} strokeWidth={1.3} className="text-gold-deep" aria-hidden="true" />
              <span className="font-serif text-xl leading-tight">{label}</span>
            </StaggerItem>
          ))}
          <StaggerItem as="li" className="flex flex-col justify-end bg-accent p-6 text-charcoal md:p-8">
            <span className="text-sm text-charcoal/80">…plus a 24-hour front desk and laundry service.</span>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}

function DiningPreview() {
  const { dining } = siteConfig
  return (
    <section className="section overflow-hidden">
      <div className="container-luxe grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <SectionHeading
            eyebrow="Restaurant & Rooftop Bar"
            title={
              <>
                Food that brings <em className="text-accent-ink">guests back.</em>
              </>
            }
          />
          <Reveal delay={0.15}>
            <p className="lead mt-7 text-stone">
              {dining.restaurantName} on the ground floor serves Indian and Chinese favourites all day, from butter chicken and
              paneer tikka to momos. Upstairs, the rooftop bar serves drinks with a view over the town.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-charcoal/10 pt-6 text-sm text-stone">
              <li>Indian &amp; Chinese favourites</li>
              <li>Free breakfast buffet for guests</li>
              <li>Rooftop bar &amp; lounge</li>
              <li>Private dining on request</li>
            </ul>
          </Reveal>
          <Reveal delay={0.3} className="mt-10">
            <ButtonLink to="/dining" arrow>
              Explore Dining
            </ButtonLink>
          </Reveal>
        </div>

        <div className="order-1 grid grid-cols-12 gap-4 lg:order-2 lg:col-span-7 lg:col-start-6 md:gap-5">
          <ImageReveal image={images.restaurantHall} sizes="(min-width: 1024px) 34vw, 60vw" ratio={1.3} className="col-span-7 row-span-2 aspect-[3/4] rounded-[3px]" />
          <ImageReveal image={images.tandooriCloseUp} sizes="(min-width: 1024px) 22vw, 40vw" ratio={1} from="right" className="col-span-5 aspect-square self-end rounded-[3px]" />
          <ImageReveal image={images.barUmbrellas} sizes="(min-width: 1024px) 22vw, 40vw" ratio={1} from="right" className="col-span-5 aspect-square rounded-[3px]" />
        </div>
      </div>
    </section>
  )
}

function EventsBand() {
  return (
    <section className="relative isolate overflow-hidden bg-espresso text-ivory">
      <ParallaxImage image={images.birthdayBalloons} className="absolute! inset-0 -z-20" strength={9} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/90 via-espresso/60 to-espresso/10" aria-hidden="true" />
      <div className="container-luxe section grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="Events & Celebrations"
            title="Banquets and celebrations, handled with care"
            tone="light"
            intro="Our banquet hall hosts weddings, birthdays, corporate meets and family functions, with our team taking care of the details."
          />
          <Stagger as="ul" className="mt-10 flex flex-wrap gap-x-3 gap-y-3" stagger={0.06}>
            {eventTypes.map((e) => (
              <StaggerItem as="li" key={e.slug}>
                <span className="inline-block rounded-full border border-ivory/25 px-4 py-2 text-sm text-ivory/85 backdrop-blur-sm">{e.title}</span>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.2} className="mt-12 flex flex-wrap gap-4">
            <ButtonLink to="/events" variant="light" arrow>
              Plan an Event
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// Bento spans for the seven preview images (2 columns on mobile, 4 on desktop).
const bento = [
  'col-span-2 row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-2',
  'col-span-1 row-span-1',
  'col-span-2 row-span-1 lg:col-span-1',
  'col-span-1 row-span-1 lg:col-span-2',
  'col-span-1 row-span-1 lg:col-span-1',
]

function GalleryPreview() {
  const [active, setActive] = useState(null)
  return (
    <section className="section">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Gallery"
          title="A glimpse of life here"
          align="center"
          intro="Lit-up evenings, tables set for friends and nights on the rooftop."
        />
        <Stagger className="mt-16 grid auto-rows-[9.5rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[13rem] md:gap-5 lg:auto-rows-[15rem] lg:grid-cols-4" stagger={0.07}>
          {galleryPreview.map((img, i) => (
            <StaggerItem key={img.id} className={bento[i]}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`View image: ${img.alt}`}
                className="group relative block h-full w-full overflow-hidden rounded-[3px] bg-sand"
              >
                <Img
                  image={img}
                  sizes={i === 0 ? '(min-width: 1024px) 48vw, 100vw' : '(min-width: 1024px) 24vw, 50vw'}
                  maxWidth={i === 0 ? 1920 : 1080}
                  className="h-full w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.06]"
                />
                <span className="absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/15" />
              </button>
            </StaggerItem>
          ))}
        </Stagger>
        <Lightbox items={galleryPreview} index={active} onChange={setActive} onClose={() => setActive(null)} />
        <Reveal className="mt-12 text-center">
          <ButtonLink to="/gallery" variant="outline" arrow>
            Explore Our Gallery
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  const { brand } = siteConfig
  return (
    <PageTransition description={brand.description} image={images.heroFacade}>
      <EventBanner />
      <Hero
        size="full"
        image={images.heroFacade}
        imagePosition="72% center"
        video={brand.heroVideo}
        eyebrow={`Hotel Silk Inn · Malda · Estd. ${brand.established}`}
        title={['Stay, dine and celebrate', 'in the heart of Malda.']}
        subtitle="Rooms and suites, an all-day restaurant, a rooftop bar and a banquet hall in Sunny Park."
        scrollIndicator
      >
        <ButtonLink to="/enquiry" variant="light" arrow>
          Book Your Stay
        </ButtonLink>
        <ButtonLink to="/rooms" variant="glass">
          Explore Rooms
        </ButtonLink>
      </Hero>
      <Welcome />
      <RoomsTeaser />
      <DiningPreview />
      <EventsBand />
      <GalleryPreview />
      <ReviewsStrip />
      <MapSection />
      <CTASection />
    </PageTransition>
  )
}
