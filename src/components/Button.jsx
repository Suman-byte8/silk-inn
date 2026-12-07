import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const variants = {
  primary: 'btn-primary',
  gold: 'btn-gold',
  light: 'btn-light',
  glass: 'btn-glass',
  outline: 'btn-outline',
  dark: 'btn-dark',
}

/** CTA that renders a router <Link> for `to`, or an <a> for `href` (external links open in a new tab). */
export default function ButtonLink({ to, href, variant = 'primary', arrow = false, icon: Icon, children, className = '', ...rest }) {
  const classes = `btn ${variants[variant] ?? ''} ${className}`
  const content = (
    <>
      {Icon && <Icon size={16} strokeWidth={1.6} aria-hidden="true" />}
      <span>{children}</span>
      {arrow && <ArrowRight size={15} strokeWidth={1.6} className="arrow" aria-hidden="true" />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  const external = href && /^https?:/.test(href)
  return (
    <a href={href} className={classes} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {content}
    </a>
  )
}
