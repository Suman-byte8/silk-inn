import { useState } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import GalleryGrid from '../components/GalleryGrid'
import CTASection from '../components/CTASection'
import { Reveal } from '../components/Motion'
import { galleryCategories, galleryItems } from '../data/gallery'
import { images } from '../data/images'
import { EASE } from '../utils/motion'

export default function Gallery() {
  const [category, setCategory] = useState('All')
  const items = category === 'All' ? galleryItems : galleryItems.filter((i) => i.category === category)

  return (
    <PageTransition
      title="Photo Gallery | Hotel Silk Inn, Malda"
      description="Photos of Hotel Silk Inn in Sunny Park, Malda: the hotel, restaurant, rooftop bar, food and events."
      image={images.barUmbrellas}
    >
      <Hero image={images.barUmbrellas} size="medium" eyebrow="Gallery" title="Moments at Silk Inn" subtitle="Our spaces, our kitchen and the celebrations we’ve hosted." />

      <section className="section-tight">
        <div className="container-luxe">
          <Reveal>
            <div className="no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
              <div role="tablist" aria-label="Filter gallery by category" className="flex w-max gap-2 md:mx-auto">
                {galleryCategories.map((c) => {
                  const count = c === 'All' ? galleryItems.length : galleryItems.filter((i) => i.category === c).length
                  return (
                    <button
                      key={c}
                      type="button"
                      role="tab"
                      aria-selected={category === c}
                      onClick={() => setCategory(c)}
                      className={`relative rounded-full px-5 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 ${
                        category === c ? 'text-charcoal' : 'text-charcoal/65 hover:text-charcoal'
                      }`}
                    >
                      {category === c && (
                        <motion.span layoutId="gallery-filter" className="absolute inset-0 -z-10 rounded-full bg-accent" transition={{ duration: 0.6, ease: EASE }} />
                      )}
                      <span className="relative">
                        {c} <span className="opacity-50">{count}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </Reveal>

          {/* Re-keyed per category so items animate in fresh after each filter change. */}
          <motion.div key={category} className="mt-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <GalleryGrid items={items} />
          </motion.div>
        </div>
      </section>

      <CTASection
        eyebrow="See it for yourself"
        title={['Photos only tell', 'half the story.']}
        text="Stay a night, share a meal or celebrate with us in Malda. It’s all better in person."
        image={images.restaurantPartition}
      />
    </PageTransition>
  )
}
