import { Link } from 'react-router-dom'
import { ArrowRight, BedDouble, Users } from 'lucide-react'
import Img from './Img'

/** Portrait card for a stay: image, name, capacity, key amenities and a discover link. */
export default function AccommodationCard({ stay, sizes = '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw' }) {
  const href = `/accommodation/${stay.slug}`
  return (
    <article className="group flex h-full flex-col">
      <Link to={href} className="relative block aspect-[4/5] overflow-hidden rounded-[3px] bg-sand" aria-label={`Discover ${stay.name}`}>
        <Img
          image={stay.hero}
          ratio={1.25}
          sizes={sizes}
          maxWidth={1440}
          className="h-full w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        <span className="eyebrow absolute left-4 top-4 rounded-[2px] bg-ivory/92 px-3 py-2 text-[0.6rem] text-forest backdrop-blur-sm">
          {stay.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-7">
        <h3 className="font-serif text-[2rem] leading-none">
          <Link to={href} className="transition-colors duration-500 hover:text-olive">
            {stay.name}
          </Link>
        </h3>
        <p className="mt-2 font-serif text-lg italic text-gold-deep">{stay.tagline}</p>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-stone">{stay.summary}</p>

        <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-charcoal/10 pt-5 text-[0.8rem] text-charcoal/80">
          <div className="flex items-center gap-2">
            <dt className="sr-only">Capacity</dt>
            <Users size={15} strokeWidth={1.5} className="text-gold-deep" aria-hidden="true" />
            <dd>{stay.capacity.label}</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="sr-only">Bed</dt>
            <BedDouble size={15} strokeWidth={1.5} className="text-gold-deep" aria-hidden="true" />
            <dd>{stay.bed}</dd>
          </div>
        </dl>
        <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[0.8rem] text-stone">
          {stay.amenities.slice(0, 3).map((a, i) => (
            <li key={a} className="flex items-center gap-3">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />}
              {a}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-7">
          <Link to={href} className="link-arrow text-forest">
            Discover More <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
