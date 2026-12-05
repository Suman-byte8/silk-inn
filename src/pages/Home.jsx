import { useState } from 'react'
import { Leaf, Sprout, Sun } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import ButtonLink from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import Lightbox from '../components/Lightbox'
import Testimonials from '../components/Testimonials'
import MapSection from '../components/MapSection'
import CTASection from '../components/CTASection'
import Img from '../components/Img'
import { ImageReveal, ParallaxImage, Reveal, Stagger, StaggerItem } from '../components/Motion'
import { siteConfig } from '../config/siteConfig'
import { images } from '../data/images'
import { eventTypes } from '../data/events'
import { galleryPreview } from '../data/gallery'

const pillars = [
  { icon: Leaf, title: 'Rooted in nature', text: 'Gardens, fields and open skies set the pace of every day.' },
  { icon: Sprout, title: 'Farm to table', text: 'Seasonal food, much of it grown a short walk from the kitchen.' },
  { icon: Sun, title: 'Unhurried hospitality', text: 'Warm, personal care from a team that knows your name.' },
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
                A slower rhythm, <em className="text-olive">close to the land.</em>
              </>
            }
          />
          <Reveal delay={0.15}>
            <p className="lead mt-7 text-stone">
              Set among gardens, orchards and open fields, {siteConfig.brand.name} is a farmstay retreat where days are measured in
              long breakfasts, lazy swims and golden evenings. Come for the quiet, stay for the food, and leave feeling a little more
              like yourself.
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

function DiningPreview() {
  const { dining } = siteConfig
  return (
    <section className="section overflow-hidden bg-sand-light">
      <div className="container-luxe grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <SectionHeading
            eyebrow={`Dining · ${dining.restaurantName}`}
            title={
              <>
                Food that tastes of <em className="text-olive">where it grew.</em>
              </>
            }
          />
          <Reveal delay={0.15}>
            <p className="lead mt-7 text-stone">
              Our kitchen follows the garden and the seasons: fresh herbs, just-picked vegetables and home-style regional recipes,
              served on the terrace, by the pool or under the stars.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-charcoal/10 pt-6 text-sm text-stone">
              <li>Garden-fresh produce</li>
              <li>Regional home-style cooking</li>
              <li>Slow, generous breakfasts</li>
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
          <ImageReveal image={images.cutlets} sizes="(min-width: 1024px) 22vw, 40vw" ratio={1} from="right" className="col-span-5 aspect-square rounded-[3px]" />
        </div>
      </div>
    </section>
  )
}

function EventsBand() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-deep text-ivory">
      <ParallaxImage image={images.birthdayBalloons} alt="" className="absolute! inset-0 -z-20" strength={9} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep/90 via-forest-deep/60 to-forest-deep/10" aria-hidden="true" />
      <div className="container-luxe section grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="Events & Celebrations"
            title="Gather everyone you love, somewhere beautiful"
            tone="light"
            intro="From garden weddings to milestone birthdays and quiet corporate retreats, our team plans every detail around you."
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
          intro="Sunlight on the water, tables set for friends, mornings in the garden."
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
                <span className="absolute inset-0 bg-forest-deep/0 transition-colors duration-500 group-hover:bg-forest-deep/15" />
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
      <Hero
        size="full"
        image={images.heroFacade}
        imagePosition="72% center"
        video={brand.heroVideo}
        eyebrow={brand.tagline}
        title={['Slow days,', 'rooted in nature.']}
        subtitle="Garden villas, farm-to-table food and open skies: a retreat for families, couples and celebrations, far from the rush."
        scrollIndicator
      >
        <ButtonLink to="/about" variant="light" arrow>
          Discover Silk Inn
        </ButtonLink>
        <ButtonLink to="/enquiry" variant="glass">
          Plan Your Visit
        </ButtonLink>
      </Hero>
      <Welcome />
      <DiningPreview />
      <EventsBand />
      <GalleryPreview />
      <Testimonials />
      <MapSection />
      <CTASection />
    </PageTransition>
  )
}
