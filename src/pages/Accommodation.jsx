import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BedDouble, Check, Eye, Users } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import ButtonLink from '../components/Button'
import CTASection from '../components/CTASection'
import Img from '../components/Img'
import { Reveal } from '../components/Motion'
import { accommodations, accommodationCategories } from '../data/accommodations'
import { images } from '../data/images'
import { EASE } from '../utils/motion'

function StayRow({ stay, index }) {
  const flip = index % 2 === 1
  const [main, ...thumbs] = stay.gallery
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: EASE }}
      className="grid gap-10 lg:grid-cols-12 lg:gap-14"
    >
      <div className={`grid grid-cols-3 gap-3 md:gap-4 lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <Link to={`/accommodation/${stay.slug}`} className="group col-span-3 block aspect-[16/10] overflow-hidden rounded-[3px] bg-sand">
          <Img
            image={main}
            ratio={0.625}
            sizes="(min-width: 1024px) 55vw, 100vw"
            alt={`${stay.name}: ${main.alt}`}
            className="h-full w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.05]"
          />
        </Link>
        {thumbs.slice(0, 3).map((img) => (
          <div key={img.id} className="aspect-[4/3] overflow-hidden rounded-[3px] bg-sand">
            <Img image={img} ratio={0.75} sizes="(min-width: 1024px) 18vw, 32vw" maxWidth={768} className="h-full w-full object-cover" />
          </div>
        ))}
      </div>

      <div className={`flex flex-col justify-center lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <p className="eyebrow text-gold-deep">
          {String(index + 1).padStart(2, '0')} · {stay.category}
        </p>
        <h2 className="display-md mt-5">
          <Link to={`/accommodation/${stay.slug}`} className="transition-colors duration-500 hover:text-olive">
            {stay.name}
          </Link>
        </h2>
        <p className="mt-3 font-serif text-xl italic text-gold-deep">{stay.tagline}</p>
        <p className="mt-6 leading-relaxed text-stone">{stay.summary}</p>

        <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-charcoal/10 py-6 text-sm xs:grid-cols-3">
          <div className="flex items-center gap-3">
            <Users size={17} strokeWidth={1.4} className="text-gold-deep" aria-hidden="true" />
            <div>
              <dt className="text-[0.62rem] uppercase tracking-[0.2em] text-stone">Capacity</dt>
              <dd>{stay.capacity.label}</dd>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <BedDouble size={17} strokeWidth={1.4} className="text-gold-deep" aria-hidden="true" />
            <div>
              <dt className="text-[0.62rem] uppercase tracking-[0.2em] text-stone">Bed</dt>
              <dd>{stay.bed}</dd>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Eye size={17} strokeWidth={1.4} className="text-gold-deep" aria-hidden="true" />
            <div>
              <dt className="text-[0.62rem] uppercase tracking-[0.2em] text-stone">View</dt>
              <dd>{stay.view}</dd>
            </div>
          </div>
        </dl>

        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-charcoal/80">
          {stay.amenities.map((a) => (
            <li key={a} className="flex items-center gap-2">
              <Check size={14} strokeWidth={1.6} className="shrink-0 text-olive" aria-hidden="true" /> {a}
            </li>
          ))}
        </ul>

        {stay.price && <p className="mt-6 font-serif text-2xl">{stay.price}</p>}

        <div className="mt-9 flex flex-wrap items-center gap-6">
          <ButtonLink to={`/accommodation/${stay.slug}`} arrow>
            View Details
          </ButtonLink>
          <Link to={`/enquiry?stay=${stay.slug}`} className="link-arrow text-forest">
            Enquire <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

export default function Accommodation() {
  const [category, setCategory] = useState('All')
  const list = category === 'All' ? accommodations : accommodations.filter((a) => a.category === category)

  return (
    <PageTransition
      title="Accommodation"
      description="Pool villas, garden cottages, family suites and secluded retreats, each set among the gardens."
      image={images.villaReflection}
    >
      <Hero
        image={images.villaReflection}
        eyebrow="Accommodation"
        title={['Rest, the way', 'it should feel.']}
        subtitle="Private villas, garden cottages and family suites, each one a quiet place to come back to."
      />

      <section className="section">
        <div className="container-luxe">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our stays"
              title="Choose your corner of the garden"
              intro="Every stay is designed for comfort and calm, with natural textures, soft light and the outdoors close at hand."
            />
            <Reveal>
              <div role="tablist" aria-label="Filter by accommodation type" className="flex flex-wrap gap-2">
                {accommodationCategories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    role="tab"
                    aria-selected={category === c}
                    onClick={() => setCategory(c)}
                    className={`relative rounded-full px-5 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 ${
                      category === c ? 'text-ivory' : 'text-charcoal/70 hover:text-charcoal'
                    }`}
                  >
                    {category === c && (
                      <motion.span layoutId="stay-filter" className="absolute inset-0 -z-10 rounded-full bg-forest" transition={{ duration: 0.6, ease: EASE }} />
                    )}
                    <span className="relative">{c}</span>
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="mt-20 space-y-24 md:space-y-32">
            <AnimatePresence mode="popLayout">
              {list.map((stay, i) => (
                <StayRow key={stay.slug} stay={stay} index={i} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Not sure which to choose?"
        title={['Tell us about your trip,', 'we’ll find the right fit.']}
        text="Share your dates and who’s travelling, and our team will suggest the stay that suits you best."
        image={images.poolDusk}
      />
    </PageTransition>
  )
}
