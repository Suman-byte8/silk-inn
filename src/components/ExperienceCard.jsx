import Img from './Img'

/**
 * Immersive image card. On hover-capable devices the description slides up on
 * hover; on touch devices it is always visible.
 */
export default function ExperienceCard({ experience, index, className = '', aspect = 'aspect-[3/4]' }) {
  return (
    <article className={`group relative isolate overflow-hidden rounded-[3px] bg-forest text-ivory ${aspect} ${className}`}>
      <Img
        image={experience.image}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        maxWidth={1440}
        className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1800ms] ease-luxe group-hover:scale-[1.07]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/25 to-black/5 transition-opacity duration-700" />

      {index !== undefined && (
        <span className="absolute right-5 top-5 font-serif text-lg italic text-ivory/70">{String(index + 1).padStart(2, '0')}</span>
      )}

      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <p className="eyebrow text-gold-light">{experience.kicker}</p>
        <h3 className="mt-3 font-serif text-[2.1rem] leading-none md:text-[2.5rem]">{experience.title}</h3>
        <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-luxe [@media(hover:hover)]:grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr]">
          <p className="overflow-hidden text-[0.95rem] leading-relaxed text-ivory/80">
            <span className="block pt-4">{experience.description}</span>
          </p>
        </div>
        <span className="mt-6 block h-px w-12 bg-gold transition-all duration-700 ease-luxe group-hover:w-24" aria-hidden="true" />
      </div>
    </article>
  )
}
