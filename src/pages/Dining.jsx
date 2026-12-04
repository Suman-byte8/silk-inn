import { Clock } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import ButtonLink from '../components/Button'
import EnquiryForm from '../components/EnquiryForm'
import GalleryGrid from '../components/GalleryGrid'
import Img from '../components/Img'
import { ImageReveal, ParallaxImage, Reveal, RevealLines, Stagger, StaggerItem } from '../components/Motion'
import { siteConfig } from '../config/siteConfig'
import { images } from '../data/images'
import { cuisinePillars, diningExperiences, foodGallery } from '../data/dining'

export default function Dining() {
  const { dining, brand } = siteConfig
  return (
    <PageTransition
      title="Dining"
      description={`Garden-led, seasonal dining at ${dining.restaurantName}: slow breakfasts, regional flavours and private dinners at ${brand.name}.`}
      image={images.restaurantBooths}
    >
      <Hero
        image={images.restaurantBooths}
        eyebrow={`Dining · ${dining.restaurantName}`}
        title={['Long tables,', 'good company.']}
        subtitle="Seasonal food cooked with care, served slowly, and best shared."
      >
        <ButtonLink href="#private-dining" variant="light" arrow>
          Reserve a Table
        </ButtonLink>
      </Hero>

      {/* Introduction */}
      <section className="section overflow-hidden">
        <div className="container-luxe grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The Restaurant"
              title={
                <>
                  Cooking with the <em className="text-olive">seasons</em>
                </>
              }
            />
            <Reveal delay={0.12}>
              <p className="lead mt-7 text-stone">
                At {dining.restaurantName}, the menu follows the garden. Herbs and vegetables come from close by, recipes come from
                the region and from home kitchens, and everything is cooked fresh to be enjoyed without hurry.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 leading-relaxed text-stone">
                Eat on the open terrace, beside the pool, or somewhere quieter for just the two of you. Tell us about dietary needs
                and we’ll cook around them.
              </p>
            </Reveal>
          </div>
          <div className="relative lg:col-span-6 lg:col-start-7">
            <ImageReveal image={images.restaurantLongView} ratio={1.2} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[5/6] rounded-[3px]" />
            <Reveal
              delay={0.4}
              className="absolute -bottom-10 -left-4 hidden max-w-[16rem] bg-forest p-7 text-ivory sm:block lg:-left-16"
            >
              <p className="font-serif text-2xl italic leading-snug">“Food tastes better when you’re in no hurry.”</p>
              <p className="eyebrow mt-4 text-gold-light">Our kitchen</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Atmosphere */}
      <section className="relative isolate flex min-h-[75svh] items-center overflow-hidden text-ivory">
        <ParallaxImage image={images.foodSpread} alt="" className="absolute! inset-0 -z-20" strength={9} />
        <div className="absolute inset-0 -z-10 bg-forest-deep/60" aria-hidden="true" />
        <div className="container-luxe py-28 text-center">
          <Reveal className="eyebrow text-gold-light" y={14}>
            The Atmosphere
          </Reveal>
          <RevealLines as="h2" inView lines={['Candlelight, festoon lights', 'and the sound of laughter.']} className="display-lg mx-auto mt-6 max-w-4xl" />
          <Reveal delay={0.25}>
            <p className="lead mx-auto mt-7 max-w-xl text-ivory/85">
              Evenings here are relaxed and warm, with tables under the trees, soft music and conversations that carry on long after
              dessert.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Cuisine */}
      <section className="section">
        <div className="container-luxe">
          <SectionHeading eyebrow="Cuisine" title="What’s on the table" align="center" intro="Simple, honest cooking that lets good ingredients speak." />
          <Stagger className="mt-16 grid gap-10 md:grid-cols-3" stagger={0.12}>
            {cuisinePillars.map((c) => (
              <StaggerItem key={c.title} className="group">
                <div className="aspect-[4/5] overflow-hidden rounded-[3px] bg-sand">
                  <Img
                    image={c.image}
                    ratio={1.25}
                    sizes="(min-width: 768px) 31vw, 100vw"
                    maxWidth={1080}
                    className="h-full w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.05]"
                  />
                </div>
                <h3 className="mt-6 font-serif text-3xl">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-stone">{c.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Hours + special experiences */}
      <section className="section bg-sand-light">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal className="rounded-[3px] border border-charcoal/10 bg-ivory p-8 md:p-10">
              <Clock size={24} strokeWidth={1.2} className="text-gold-deep" aria-hidden="true" />
              <h2 className="mt-6 font-serif text-4xl">Opening hours</h2>
              <dl className="mt-8">
                {dining.hours.map((h) => (
                  <div key={h.label} className="flex items-baseline justify-between gap-4 border-b border-dashed border-charcoal/15 py-4">
                    <dt className="font-serif text-xl">{h.label}</dt>
                    <dd className="text-sm text-stone">{h.time}</dd>
                  </div>
                ))}
              </dl>
              {dining.hoursNote && <p className="mt-6 text-sm text-stone">{dining.hoursNote}</p>}
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <SectionHeading eyebrow="Special dining" title="Moments worth dressing up for" size="sm" />
            <Stagger className="mt-12 space-y-8" stagger={0.12}>
              {diningExperiences.map((d) => (
                <StaggerItem key={d.title} className="group grid grid-cols-[7rem_1fr] items-center gap-6 border-b border-charcoal/10 pb-8 sm:grid-cols-[10rem_1fr]">
                  <div className="aspect-square overflow-hidden rounded-[3px]">
                    <Img image={d.image} ratio={1} sizes="160px" maxWidth={480} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl md:text-3xl">{d.title}</h3>
                    <p className="mt-2 text-stone">{d.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Food gallery */}
      <section className="section">
        <div className="container-luxe">
          <SectionHeading eyebrow="From our kitchen" title="A taste of the table" />
          <div className="mt-14">
            <GalleryGrid items={foodGallery.map((img) => ({ ...img, category: 'Dining' }))} columns="columns-2 lg:columns-4" gap="gap-3 md:gap-5" />
          </div>
        </div>
      </section>

      {/* Private dining enquiry */}
      <section id="private-dining" className="section scroll-mt-20 bg-forest text-ivory">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Reservations & private dining"
              title="Reserve a table or plan a private dinner"
              tone="light"
              size="sm"
              intro="Table reservations, poolside dinners, birthdays, anniversaries or a family feast. Tell us what you have in mind."
            />
          </div>
          <Reveal delay={0.1} className="rounded-[3px] bg-ivory p-6 text-charcoal sm:p-10 lg:col-span-7 lg:col-start-6 lg:p-12">
            <EnquiryForm
              variant="compact"
              defaults={{ category: 'Private Dining' }}
              fields={['name', 'phone', 'email', 'checkIn', 'guests', 'message']}
              labels={{ checkIn: 'Preferred Date', message: 'Occasion & preferences' }}
              contextLabel="Dining & private dinners"
            />
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}
