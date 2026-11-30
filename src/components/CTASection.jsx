import ButtonLink from './Button'
import { ParallaxImage, Reveal, RevealLines } from './Motion'
import { WhatsAppIcon } from './SocialIcons'
import { siteConfig } from '../config/siteConfig'
import { images } from '../data/images'
import { whatsappHref } from '../utils/contact'

/** Full-bleed closing call to action over a parallax photograph. */
export default function CTASection({
  eyebrow = 'Your stay awaits',
  title = ['Every stay begins', 'with a conversation.'],
  text = 'Tell us when you’d like to visit and who you’re bringing. We’ll take care of the rest.',
  image = images.fieldsSunset,
  primary = { label: 'Make an Enquiry', to: '/enquiry' },
  showWhatsApp = true,
}) {
  const wa = showWhatsApp ? whatsappHref(`Hello ${siteConfig.brand.name}, I would like to plan a stay.`) : null

  return (
    <section className="relative isolate flex min-h-[78svh] items-center overflow-hidden text-ivory">
      <ParallaxImage image={image} alt="" className="absolute! inset-0 -z-20" strength={9} />
      <div className="absolute inset-0 -z-10 bg-forest-deep/55" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/70 via-transparent to-forest-deep/30" aria-hidden="true" />

      <div className="container-luxe py-28 text-center">
        <Reveal className="eyebrow flex items-center justify-center gap-4 text-gold-light" y={14}>
          <span className="h-px w-10 bg-current" aria-hidden="true" />
          {eyebrow}
          <span className="h-px w-10 bg-current" aria-hidden="true" />
        </Reveal>
        <RevealLines as="h2" lines={title} inView className="display-lg mx-auto mt-7 max-w-4xl" />
        <Reveal delay={0.25}>
          <p className="lead mx-auto mt-7 max-w-xl text-ivory/85">{text}</p>
        </Reveal>
        <Reveal delay={0.35} className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink to={primary.to} variant="light" arrow>
            {primary.label}
          </ButtonLink>
          {wa && (
            <ButtonLink href={wa} variant="glass" icon={WhatsAppIcon}>
              WhatsApp Us
            </ButtonLink>
          )}
        </Reveal>
      </div>
    </section>
  )
}
