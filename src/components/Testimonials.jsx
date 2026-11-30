import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { EASE } from '../utils/motion'

/**
 * Guest testimonials from siteConfig.reviews.testimonials (real reviews only).
 * With no testimonials but a Google reviews URL, shows a reviews link instead.
 * With neither, renders nothing.
 */
export default function Testimonials() {
  const { testimonials, googleReviewsUrl } = siteConfig.reviews
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)

  if (!testimonials.length && !googleReviewsUrl) return null

  if (!testimonials.length) {
    return (
      <section className="section-tight bg-ivory">
        <div className="container-luxe flex flex-col items-start justify-between gap-8 border-y border-charcoal/10 py-14 md:flex-row md:items-center">
          <div>
            <p className="eyebrow text-gold-deep">Guest stories</p>
            <p className="display-sm mt-4 max-w-2xl">Read what our guests say about their stay.</p>
          </div>
          <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="link-arrow text-forest">
            Reviews on Google <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </section>
    )
  }

  const go = (step) => {
    setDir(step)
    setIndex((i) => (i + step + testimonials.length) % testimonials.length)
  }
  const t = testimonials[index]

  return (
    <section className="section bg-ivory" aria-roledescription="carousel" aria-label="Guest testimonials">
      <div className="container-luxe">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow text-gold-deep">Guest stories</p>
          <div className="relative mt-10 min-h-[16rem] md:min-h-[14rem]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <span className="font-serif text-7xl leading-none text-gold" aria-hidden="true">
                  “
                </span>
                <blockquote className="-mt-6 font-serif text-[1.7rem] italic leading-snug md:text-[2.4rem]">{t.quote}</blockquote>
                <figcaption className="mt-8 text-sm">
                  <span className="font-semibold uppercase tracking-[0.2em]">{t.name}</span>
                  {t.detail && <span className="text-stone"> · {t.detail}</span>}
                  {t.source && <span className="text-stone"> · via {t.source}</span>}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          {testimonials.length > 1 && (
            <div className="mt-10 flex items-center justify-center gap-6">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/20 transition-colors hover:bg-forest hover:text-ivory">
                <ChevronLeft size={18} strokeWidth={1.4} />
              </button>
              <span className="eyebrow text-stone">
                {index + 1} / {testimonials.length}
              </span>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/20 transition-colors hover:bg-forest hover:text-ivory">
                <ChevronRight size={18} strokeWidth={1.4} />
              </button>
            </div>
          )}
          {googleReviewsUrl && (
            <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="link-arrow mt-10 text-forest">
              More reviews on Google <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
