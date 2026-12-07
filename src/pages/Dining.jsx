import { Check, Clock } from 'lucide-react'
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
import { barGallery, barHighlights, cuisinePillars, foodGallery } from '../data/dining'

// Approved Google review used as the pull quote.
const pullQuote = siteConfig.reviews.testimonials.find((t) => t.name === 'Subarna D.')

export default function Dining() {
  const { dining } = siteConfig
  const barName = dining.bar.name || 'The Rooftop Bar'

  return (
    <PageTransition
      title="Restaurant & Rooftop Bar in Malda | Hotel Silk Inn"
      description="Indian and Chinese food at Hotel Silk Inn's all-day restaurant in Sunny Park, Malda, plus a rooftop bar with views over the town."
      image={images.restaurantBooths}
    >
      <Hero
        image={images.restaurantBooths}
        eyebrow="Restaurant & Rooftop Bar"
        title={['Indian & Chinese,', 'cooked with care.']}
        subtitle="An all-day restaurant on the ground floor and a rooftop bar with views over Malda town."
      >
        <ButtonLink href="#private-dining" variant="light" arrow>
          Reserve a Table
        </ButtonLink>
      </Hero>

      {/* The restaurant */}
      <section className="section overflow-hidden">
        <div className="container-luxe grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={dining.restaurantName}
              title={
                <>
                  Good food, <em className="text-accent-ink">all day</em>
                </>
              }
            />
            <Reveal delay={0.12}>
              <p className="lead mt-7 text-stone">
                Our ground-floor restaurant serves Indian and Chinese food from breakfast to dinner. North Indian dishes are a
                favourite: guests often order the butter chicken, paneer tikka and tandoori platters, along with momos and
                Indo-Chinese starters.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 leading-relaxed text-stone">
                Sit in a booth or at the banquette, or ask for the private dining corner for a quieter meal. Tell us about any
                dietary needs and we’ll do our best to cook around them.
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <p className="mt-5 text-sm text-stone">
                Also available for delivery on{' '}
                {dining.zomatoUrl ? (
                  <a href={dining.zomatoUrl} target="_blank" rel="noopener noreferrer" className="text-accent-ink underline">
                    Zomato
                  </a>
                ) : (
                  'Zomato'
                )}
                .
              </p>
            </Reveal>
          </div>
          <div className="relative lg:col-span-6 lg:col-start-7">
            <ImageReveal image={images.restaurantLongView} ratio={1.2} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[5/6] rounded-[3px]" />
            {pullQuote && (
              <Reveal as="figure" delay={0.4} className="absolute -bottom-10 -left-4 hidden max-w-[17rem] bg-accent p-7 text-charcoal sm:block lg:-left-16">
                <blockquote className="font-serif text-2xl italic leading-snug">“{pullQuote.quote}”</blockquote>
                <figcaption className="eyebrow mt-4 text-charcoal/75">
                  {pullQuote.name} · {pullQuote.source}
                </figcaption>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Rooftop bar: banner */}
      <section id="rooftop-bar" className="relative isolate flex min-h-[75svh] scroll-mt-20 items-center overflow-hidden text-ivory">
        <ParallaxImage image={images.barNight} className="absolute! inset-0 -z-20" strength={9} />
        <div className="absolute inset-0 -z-10 bg-espresso/60" aria-hidden="true" />
        <div className="container-luxe py-28 text-center">
          <Reveal className="eyebrow text-gold-light" y={14}>
            {barName}
          </Reveal>
          <RevealLines as="h2" inView lines={['Drinks with a view', 'over Malda town.']} className="display-lg mx-auto mt-6 max-w-4xl" />
          <Reveal delay={0.25}>
            <p className="lead mx-auto mt-7 max-w-xl text-ivory/85">
              Upstairs, our rooftop bar and lounge is the place for an evening out: good drinks, tasty snacks and the town lights
              below.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Rooftop bar: details */}
      <section className="section bg-sand-light">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Rooftop bar & lounge" title="Evenings on the rooftop" size="sm" />
            <Stagger as="ul" className="mt-8 space-y-3" stagger={0.06}>
              {barHighlights.map((h) => (
                <StaggerItem as="li" key={h} className="flex items-start gap-3 text-stone">
                  <Check size={16} strokeWidth={1.6} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" /> {h}
                </StaggerItem>
              ))}
            </Stagger>
            {/* TODO-SILKINN: rooftop bar hours (siteConfig.dining.bar.hours); hidden while empty. */}
            {dining.bar.hours && (
              <Reveal className="mt-8 flex items-center gap-3 text-sm">
                <Clock size={16} strokeWidth={1.4} className="text-gold-deep" aria-hidden="true" /> {dining.bar.hours}
              </Reveal>
            )}
          </div>
          <Stagger className="grid grid-cols-2 gap-3 md:gap-4 lg:col-span-7 lg:col-start-6" stagger={0.08}>
            {barGallery.map((img) => (
              <StaggerItem key={img.id} className="aspect-[4/3] overflow-hidden rounded-[3px] bg-sand">
                <Img image={img} sizes="(min-width: 1024px) 28vw, 50vw" maxWidth={1280} className="h-full w-full object-cover" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Cuisine */}
      <section className="section">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="On the menu"
            title="What’s on the table"
            align="center"
            intro="Generous portions of Indian and Chinese favourites, cooked fresh."
          />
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

      {/* Opening hours */}
      <section className="section bg-sand-light">
        <div className="container-luxe">
          <Reveal className="mx-auto max-w-xl rounded-[3px] border border-charcoal/10 bg-ivory p-8 md:p-10">
            <Clock size={24} strokeWidth={1.2} className="text-gold-deep" aria-hidden="true" />
            <h2 className="mt-6 font-serif text-4xl">Restaurant hours</h2>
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
      </section>

      {/* Food gallery */}
      <section className="section">
        <div className="container-luxe">
          <SectionHeading eyebrow="From our kitchen" title="A taste of the table" />
          <div className="mt-14">
            <GalleryGrid
              items={foodGallery.map((img) => ({ ...img, category: 'Dining', caption: img.alt }))}
              columns="columns-2 lg:columns-4"
              gap="gap-3 md:gap-5"
            />
          </div>
        </div>
      </section>

      {/* Reservations & private dining */}
      <section id="private-dining" className="section scroll-mt-20 bg-accent text-charcoal">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Reservations & private dining"
              title="Reserve a table or plan a private dinner"
              tone="accent"
              size="sm"
              intro="Table reservations, birthdays, anniversaries or a family meal. Tell us what you have in mind."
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
