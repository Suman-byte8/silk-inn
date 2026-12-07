import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import logoDark from '../assets/optimized/brand/logo-dark.png'
import logoLight from '../assets/optimized/brand/logo-light.png'

/**
 * Silk Inn logo (butterfly mark with wordmark), cropped from the client's logo file.
 * `tone="light"` (ivory lettering) is for dark backgrounds, `"dark"` for light ones.
 * Both versions are stacked so the switch can cross-fade with the navbar.
 */
export default function Logo({ className = '', imgClassName = 'h-14 md:h-16', tone = 'light', onClick }) {
  const { name } = siteConfig.brand
  const fade = 'transition-opacity duration-500'
  return (
    <Link to="/" onClick={onClick} aria-label={`${name}, home`} className={`relative inline-flex shrink-0 ${className}`}>
      <img src={logoLight} alt="Hotel Silk Inn Malda logo" width="720" height="515" className={`${imgClassName} w-auto ${fade} ${tone === 'light' ? 'opacity-100' : 'opacity-0'}`} />
      {/* Same logo in dark lettering, cross-faded in on light backgrounds; hidden from screen readers to avoid a repeat. */}
      <img
        src={logoDark}
        alt=""
        aria-hidden="true"
        width="720"
        height="515"
        className={`absolute inset-0 ${imgClassName} w-auto ${fade} ${tone === 'dark' ? 'opacity-100' : 'opacity-0'}`}
      />
    </Link>
  )
}
