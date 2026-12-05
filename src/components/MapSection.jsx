import { MapPin, Navigation, Phone } from 'lucide-react'
import SectionHeading from './SectionHeading'
import ButtonLink from './Button'
import Img from './Img'
import { Reveal } from './Motion'
import { WhatsAppIcon } from './SocialIcons'
import { siteConfig } from '../config/siteConfig'
import { images } from '../data/images'
import { addressLines, directionsUrl, mapEmbedUrl, telHref, whatsappHref } from '../utils/contact'

/** Address, nearby places (when configured), directions and an embedded Google Map. */
export default function MapSection({
  eyebrow = 'Location',
  title = 'Finding your way to us',
  intro = 'Close enough for a weekend escape, far enough for the city to fall quiet.',
  className = 'bg-sand-light',
}) {
  const { brand, location } = siteConfig

  return (
    <section className={`section ${className}`} aria-labelledby="location-heading">
      <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={eyebrow} title={<span id="location-heading">{title}</span>} intro={intro} />

          <Reveal delay={0.1} className="mt-10 flex gap-4">
            <MapPin size={20} strokeWidth={1.4} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" />
            <address className="not-italic">
              <span className="block font-serif text-2xl">{brand.name}</span>
              {addressLines.map((line) => (
                <span key={line} className="block text-stone">
                  {line}
                </span>
              ))}
            </address>
          </Reveal>

          {location.nearby.length > 0 && (
            <Reveal delay={0.15} className="mt-10">
              <h3 className="eyebrow text-gold-deep">Getting here</h3>
              <ul className="mt-4 divide-y divide-charcoal/10 border-y border-charcoal/10">
                {location.nearby.map((place) => (
                  <li key={place.name} className="flex items-baseline justify-between gap-4 py-4">
                    <span>
                      <span className="block font-serif text-xl">{place.name}</span>
                      {place.type && <span className="text-xs uppercase tracking-[0.18em] text-stone">{place.type}</span>}
                    </span>
                    <span className="shrink-0 text-right text-sm text-stone">
                      {place.distance}
                      {place.time && <span className="block text-xs">{place.time}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-4">
            {directionsUrl && (
              <ButtonLink href={directionsUrl} icon={Navigation}>
                Get Directions
              </ButtonLink>
            )}
            {telHref && (
              <ButtonLink href={telHref} variant="outline" icon={Phone}>
                Call Us
              </ButtonLink>
            )}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          {mapEmbedUrl ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-sand shadow-[0_40px_80px_-50px_rgba(15,41,33,0.5)] lg:aspect-auto lg:h-full lg:min-h-[520px]">
              <iframe
                title={`Map showing the location of ${brand.name}`}
                src={mapEmbedUrl}
                className="absolute inset-0 h-full w-full border-0 grayscale-[35%] sepia-[12%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          ) : (
            // Shown until a map location is configured in siteConfig.location.
            <div className="relative flex min-h-[26rem] items-end overflow-hidden rounded-[3px] text-ivory sm:aspect-[4/3] sm:min-h-0 lg:aspect-auto lg:h-full lg:min-h-[520px]">
              <Img image={images.frontLightsWide} sizes="(min-width: 1024px) 55vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/30 to-transparent" />
              <div className="relative p-8 md:p-12">
                <p className="eyebrow text-gold-light">Directions</p>
                <p className="mt-3 max-w-md font-serif text-3xl leading-tight md:text-4xl">
                  Ask us for directions. We’ll share the best route for your journey.
                </p>
                {whatsappHref() && (
                  <a
                    href={whatsappHref(`Hello ${brand.name}, could you share directions to the property?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-glass mt-8"
                  >
                    <WhatsAppIcon size={16} /> <span>Ask on WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
