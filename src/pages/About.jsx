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

const principles = [
  {
    title: 'Guests first',
    text: 'Every stay starts with listening: what you need, when you need it, and how we can make your visit easier.',
  },
  {
    title: 'Food done properly',
    text: 'Generous, well-cooked Indian and Chinese food, from the breakfast buffet to dinner and the rooftop bar.',
  },
  {
    title: 'Always listening',
    text: 'We read and reply to every review, and use what guests tell us to keep getting better.',
  },
]

const spaces = [
  // TODO-SILKINN: use a room photo here once available (the reception desk stands in for now).
  { title: 'Rooms & Suites', text: 'Air-conditioned rooms and suites, some with balconies.', to: '/rooms', image: images.receptionDesk },
  { title: 'Restaurant', text: 'Indian and Chinese food, served all day on the ground floor.', to: '/dining', image: images.restaurantBanquette },
  { title: 'Rooftop Bar', text: 'Drinks and snacks with views over the town.', to: '/dining', image: images.barSunset },
  { title: 'Banquet Hall', text: 'Weddings, birthdays, corporate meets and family functions.', to: '/events', image: images.banquetHallLong },
]

export default function About() {
  const { brand } = siteConfig
  return (
    <PageTransition
      title="About Hotel Silk Inn, Malda"
      description={`${brand.name} is a city hotel in Sunny Park, Malda, built around comfortable stays, good food and warm, personal service.`}
      image={images.barLounge}
    >
      <Hero
        image={images.barLounge}
        eyebrow="Our Story"
        title={['A city hotel', 'with a homely welcome.']}
        subtitle="Comfortable rooms, good food and personal service in Sunny Park, Malda."
      />

      {/* Story */}
      <section className="section">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal className="eyebrow flex items-center gap-4 text-gold-deep" y={14}>
              <span className="h-px w-10 bg-current" aria-hidden="true" /> Our story
            </Reveal>
            <RevealLines as="h2" inView lines={['Built around', 'our guests']} className="display-md mt-6" />
          </div>
          {/* TODO-SILKINN: owner story. Do not add names until confirmed. */}
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="font-serif text-[1.65rem] leading-snug text-charcoal md:text-[2rem]">
                <span className="float-left mr-3 mt-1 font-serif text-[5.2rem] leading-[0.8] text-gold">{brand.shortName.charAt(0)}</span>
                {brand.shortName.slice(1)} opened in {brand.established} as a hotel for people visiting Malda who want a comfortable
                room, a good meal and a team that looks after them.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-8 text-stone md:grid-cols-2">
              <Reveal delay={0.1}>
                <p className="leading-relaxed">
                  Business travellers, families, couples and leisure guests all stay with us. Rooms and suites, an all-day restaurant,
                  a rooftop bar with views over the town and a banquet hall for celebrations sit under one roof in Sunny Park.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="leading-relaxed">
                  Guests often mention the staff, the food and the homely atmosphere in their reviews. Keeping it that way is what we
                  work at every day.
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
            title="Everything under one roof"
            intro="Rooms, a restaurant, a rooftop bar and a banquet hall at one central Malda address."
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
        title={['Find the room', 'that suits you.']}
        text="Air-conditioned rooms and suites in Sunny Park, with free breakfast and free Wi-Fi."
        image={images.frontFestive}
        primary={{ label: 'Explore Rooms', to: '/rooms' }}
      />
    </PageTransition>
  )
}
