import wideBanner from '../assets/optimized/banner/adarsha_pramanik_home_banner.webp'
import mobileBanner from '../assets/optimized/banner/adarsha_pramanik_home_mobile_banner.webp'
import { telHref } from '../utils/contact'

/**
 * Full-width event poster at the top of the home page; the whole image is a tap-to-call link.
 * Phones (below 640px) get the square artwork, larger screens the wide one.
 * The top padding matches the fixed navbar's height so it never covers the artwork.
 */
export default function EventBanner() {
  return (
    <section aria-label="New Year's Eve event" className="bg-espresso pt-[5.5rem] md:pt-24">
      <a href={telHref} className="block focus-visible:-outline-offset-4">
        <picture>
          <source media="(max-width: 639px)" srcSet={mobileBanner} width={1254} height={1254} />
          <img
            src={wideBanner}
            width={2172}
            height={724}
            fetchPriority="high"
            className="block h-auto w-full"
            alt="The Final Night of 2026 at Hotel Silk Inn: Adarsha Pramanik live on stage, 31 December 2026, 7:00 PM. Call 93320 08620 to reserve your table."
          />
        </picture>
      </a>
    </section>
  )
}
