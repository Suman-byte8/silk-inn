import { ArrowUpRight, Star } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { Reveal, Stagger, StaggerItem } from './Motion'
import { siteConfig } from '../config/siteConfig'

/**
 * Google rating plus a few real guest quotes from siteConfig.reviews.
 * Renders nothing while there is neither a rating nor any testimonial.
 */
export default function ReviewsStrip({ count = 3 }) {
  const { rating, testimonials, googleReviewsUrl } = siteConfig.reviews
  const quotes = testimonials.slice(0, count)
  if (!rating && !quotes.length) return null

  return (
    <section className="section bg-accent text-charcoal" aria-labelledby="reviews-heading">
      <div className="container-luxe">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Guest reviews"
            tone="accent"
            title={
              <span id="reviews-heading">
                {rating ? (
                  <>
                    <span>{rating.score}★</span> on {rating.source}
                    <span className="block text-charcoal/70">{rating.count} reviews</span>
                  </>
                ) : (
                  'What our guests say'
                )}
              </span>
            }
          />
          {googleReviewsUrl && (
            <Reveal>
              <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="link-arrow shrink-0 text-charcoal">
                Read reviews on Google <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </Reveal>
          )}
        </div>

        {quotes.length > 0 && (
          <Stagger className="mt-14 grid gap-5 md:grid-cols-3" stagger={0.1}>
            {quotes.map((t) => (
              <StaggerItem key={t.quote} as="figure" className="flex flex-col rounded-[3px] border border-charcoal/20 p-8">
                <span className="flex gap-1 text-charcoal" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={14} strokeWidth={1.4} fill="currentColor" />
                  ))}
                </span>
                <blockquote className="mt-6 flex-1 font-serif text-[1.45rem] italic leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-6 text-xs uppercase tracking-[0.2em] text-charcoal/70">
                  {[t.name, t.source].filter(Boolean).join(' · ')}
                </figcaption>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  )
}
