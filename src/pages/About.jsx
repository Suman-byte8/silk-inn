import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import Img from '../components/Img'
import { ParallaxImage, Reveal, RevealLines, Stagger, StaggerItem } from '../components/Motion'
import { siteConfig } from '../config/siteConfig'
import { images } from '../data/images'

// TODO(client): story and philosophy copy is a draft. Replace with the owners' own words.
const principles = [
  {
    title: 'Let the land lead',
    text: 'We follow the seasons in the garden, in the kitchen and in the rhythm of each day. What grows here shapes how we live here.',
  },
  {
    title: 'Care, not ceremony',
    text: 'Hospitality should feel like being welcomed into a home: attentive and personal, never stiff.',
  },
  {
    title: 'Leave it better',
    text: 'We look after the land and the community around us, so that the place stays as beautiful as it is today.',
  },
]

const spaces = [
  { title: 'Stays', text: 'Villas, cottages and suites set among the gardens.', to: '/enquiry', image: images.roomTimber },
  { title: 'Kitchen & Dining', text: 'Seasonal, garden-led food served indoors and out.', to: '/dining', image: images.restaurantBanquette },
  { title: 'Pool & Gardens', text: 'Water, shade and lawns for slow afternoons.', to: '/gallery', image: images.gardenPool },
  { title: 'Event Spaces', text: 'Lawns, decks and halls for every kind of celebration.', to: '/events', image: images.banquetHallLong },
]

export default function About() {
  const { brand } = siteConfig
  return (
    <PageTransition
      title="About Us"
      description={`The story, philosophy and setting of ${brand.name}, a farmstay retreat rooted in nature and warm hospitality.`}
      image={images.barLounge}
    >
      <Hero
        image={images.barLounge}
        eyebrow="Our Story"
        title={['A home in the countryside,', 'open to guests.']}
        subtitle="Gardens, fields and good company: the simple things, done with care."
      />

      {/* Story */}
      <section className="section">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal className="eyebrow flex items-center gap-4 text-gold-deep" y={14}>
              <span className="h-px w-10 bg-current" aria-hidden="true" /> Our story
            </Reveal>
            <RevealLines as="h2" inView lines={['Born from a love', 'of slow living']} className="display-md mt-6" />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="font-serif text-[1.65rem] leading-snug text-charcoal md:text-[2rem]">
                <span className="float-left mr-3 mt-1 font-serif text-[5.2rem] leading-[0.8] text-gold">{brand.name.charAt(0)}</span>
                {brand.name.slice(1)} was imagined as a place to slow down: a countryside home where guests could trade traffic for
                birdsong and schedules for long, unhurried days.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-8 text-stone md:grid-cols-2">
              <Reveal delay={0.1}>
                <p className="leading-relaxed">
                  Everything here grows from that idea. The stays are tucked into the gardens rather than built over them. The
                  kitchen cooks with what the season gives. And the team looks after guests the way you’d look after friends visiting
                  your home.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="leading-relaxed">
                  Whether you come for a quiet weekend, a family holiday or a celebration you’ll remember for years, we hope you
                  leave rested, well fed and already planning your return.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Wide image */}
      <ParallaxImage image={images.barRooftopView} className="h-[60svh] min-h-[380px] md:h-[85svh]" strength={10} />

      {/* Philosophy */}
      <section className="section bg-sand-light">
        <div className="container-luxe">
          <SectionHeading eyebrow="Philosophy & Hospitality" title="What we believe in" align="center" />
          <Stagger className="mt-20 grid gap-14 md:grid-cols-3 md:gap-10">
            {principles.map((p, i) => (
              <StaggerItem key={p.title} className="border-t border-charcoal/15 pt-8">
                <span className="font-serif text-6xl italic leading-none text-gold">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 font-serif text-3xl">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-stone">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Property overview */}
      <section className="section">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="The Property"
            title="Everything within a garden’s walk"
            intro="A small, considered property designed around gardens, water and shared tables."
          />
          <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
            {spaces.map((s) => (
              <StaggerItem key={s.title}>
                <Link to={s.to} className="group block">
                  <div className="aspect-[3/4] overflow-hidden rounded-[3px] bg-sand">
                    <Img
                      image={s.image}
                      ratio={1.33}
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 90vw"
                      maxWidth={1080}
                      className="h-full w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-2xl">{s.title}</h3>
                      <p className="mt-1 text-sm text-stone">{s.text}</p>
                    </div>
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.4}
                      className="mt-1 shrink-0 text-gold-deep transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection
        eyebrow="Come and stay"
        title={['Find the stay', 'that suits you.']}
        text="Villas with private pools, garden cottages and family suites, all with the garden at the door."
        image={images.frontFestive}
        primary={{ label: 'Make an Enquiry', to: '/enquiry' }}
      />
    </PageTransition>
  )
}
