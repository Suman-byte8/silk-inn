import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'

/** Leaf-and-thread monogram with the wordmark. Colour follows `currentColor`. */
export function LogoMark({ className = 'h-9 w-9', accent = 'currentColor' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path d="M32 5c-14.5 12.4-14.5 41.6 0 54 14.5-12.4 14.5-41.6 0-54Z" stroke="currentColor" strokeWidth="2.2" />
      <path d="M32 10.5c-5.2 11.2 5.2 24.6 0 43" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export default function Logo({ className = '', onClick }) {
  const { name, tagline } = siteConfig.brand
  return (
    <Link to="/" onClick={onClick} aria-label={`${name}, home`} className={`group inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0 transition-transform duration-700 ease-luxe group-hover:rotate-[8deg]" accent="var(--color-gold)" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.6rem] font-medium tracking-[0.03em]">{name}</span>
        <span className="mt-1 text-[0.52rem] font-semibold uppercase tracking-[0.4em] opacity-75">{tagline}</span>
      </span>
    </Link>
  )
}
