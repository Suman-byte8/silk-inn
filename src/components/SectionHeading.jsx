import { Reveal } from './Motion'

/**
 * Eyebrow + serif title + optional intro.
 * tone: 'dark' (on light backgrounds) | 'light' (on dark backgrounds) | 'accent' (on orange)
 */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
  size = 'md',
  as: Tag = 'h2',
  className = '',
  children,
}) {
  const centered = align === 'center'
  const eyebrowColor = { light: 'text-gold-light', accent: 'text-charcoal/80' }[tone] ?? 'text-gold-deep'
  const introColor = { light: 'text-ivory/75', accent: 'text-charcoal/80' }[tone] ?? 'text-stone'
  const sizeClass = { lg: 'display-lg', md: 'display-md', sm: 'display-sm' }[size]

  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <Reveal className={`eyebrow flex items-center gap-4 ${eyebrowColor} ${centered ? 'justify-center' : ''}`} y={14}>
          <span className="h-px w-10 bg-current opacity-70" aria-hidden="true" />
          <span>{eyebrow}</span>
          {centered && <span className="h-px w-10 bg-current opacity-70" aria-hidden="true" />}
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <Tag className={`${sizeClass} mt-6`}>{title}</Tag>
      </Reveal>
      {intro && (
        <Reveal delay={0.16}>
          <p className={`lead mt-6 ${introColor} ${centered ? 'mx-auto max-w-xl' : 'max-w-xl'}`}>{intro}</p>
        </Reveal>
      )}
      {children && <Reveal delay={0.22}>{children}</Reveal>}
    </div>
  )
}
