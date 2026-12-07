import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { directionsUrl } from '../utils/contact'

/** Check-in / check-out times, optional nearby places, Google rating and a Maps link. */
export default function StayFacts({ showNearby = false, headingAs: Heading = 'h3', className = '' }) {
  const { stay, reviews, location } = siteConfig
  const { rating, googleReviewsUrl } = reviews

  return (
    <div className={className}>
      <Heading className="eyebrow text-gold-deep">Good to know</Heading>
      <dl className="mt-5 divide-y divide-charcoal/10 border-y border-charcoal/10 text-sm">
        <div className="flex items-baseline justify-between gap-4 py-3">
          <dt className="font-serif text-lg">Check-in</dt>
          <dd className="text-stone">{stay.checkIn}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-3">
          <dt className="font-serif text-lg">Check-out</dt>
          <dd className="text-stone">{stay.checkOut}</dd>
        </div>
      </dl>

      {showNearby && location.nearby.length > 0 && (
        <ul className="mt-6 space-y-2 text-sm text-stone">
          {location.nearby.map((place) => (
            <li key={place.name} className="flex justify-between gap-4">
              <span className="text-charcoal">{place.name}</span>
              <span className="shrink-0">{place.time ?? place.distance}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-col items-start gap-3 text-sm">
        {rating && googleReviewsUrl && (
          <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="link-arrow text-accent-ink">
            {rating.score}★ on {rating.source} · {rating.count} reviews <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>
        )}
        {directionsUrl && (
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="link-arrow text-accent-ink">
            Open in Google Maps <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  )
}
