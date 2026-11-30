import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import ExperienceCard from '../components/ExperienceCard'
import CTASection from '../components/CTASection'
import { ImageReveal, Reveal, Stagger, StaggerItem } from '../components/Motion'
import { experiences } from '../data/experiences'
import { images } from '../data/images'

// A loose "day here" rhythm. TODO(client): adjust to match what is actually offered.
const day = [
  { time: 'Morning', title: 'Mist and birdsong', text: 'An early walk along the trails, then a slow breakfast in the garden.' },
  { time: 'Midday', title: 'Sun and water', text: 'Lazy hours by the pool, a long lunch, maybe a nap in the shade.' },
  { time: 'Afternoon', title: 'Into the garden', text: 'Visit the kitchen garden, pick something for dinner, explore the farm.' },
  { time: 'Evening', title: 'Lights under the trees', text: 'Dinner outdoors, conversation and a sky full of stars.' },
]

export default function Experiences() {
  return (
    <PageTransition
      title="Experiences"
      description="Pool days, nature trails, farm life, outdoor dining, family time and romantic stays."
      image={images.mistyForest}
    >
      <Hero
        image={images.mistyForest}
        eyebrow="Experiences"
        title={['Do everything,', 'or nothing at all.']}
        subtitle="Wander the trails, join the harvest, swim beneath the palms, or simply stay put with a good book."
      />

      <section className="section">
        <div className="container-luxe">
          <div className="grid gap-10 lg:grid-cols-12">
            <SectionHeading eyebrow="Ways to spend your days" title="Simple pleasures, beautifully arranged" className="lg:col-span-6" />
            <Reveal delay={0.15} className="self-end lg:col-span-5 lg:col-start-8">
              <p className="lead text-stone">
                There is no itinerary to follow here. Choose what appeals, ask our team to arrange anything special, and let the rest
                of the day unfold.
              </p>
            </Reveal>
          </div>

          <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {experiences.map((exp, i) => (
              <StaggerItem key={exp.slug} className={i === 0 ? 'lg:col-span-2' : ''}>
                <ExperienceCard experience={exp} index={i} aspect={i === 0 ? 'aspect-[4/5] lg:aspect-auto lg:h-full' : 'aspect-[4/5]'} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* A day here */}
      <section className="section overflow-hidden bg-forest text-ivory">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="A day at the farm" title="Let the day set its own pace" tone="light" />
            <ImageReveal image={images.seedlings} ratio={1.25} sizes="(min-width: 1024px) 38vw, 100vw" className="mt-12 aspect-[4/5] rounded-[3px]" />
          </div>
          <ol className="relative self-center border-l border-ivory/15 lg:col-span-6 lg:col-start-7">
            {day.map((d, i) => (
              <Reveal as="li" key={d.time} delay={i * 0.1} className="relative pb-14 pl-10 last:pb-0">
                <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-gold" aria-hidden="true" />
                <p className="eyebrow text-gold-light">{d.time}</p>
                <h3 className="mt-3 font-serif text-3xl md:text-4xl">{d.title}</h3>
                <p className="mt-3 max-w-md text-ivory/75">{d.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CTASection
        eyebrow="Make it yours"
        title={['Planning something', 'special?']}
        text="Anniversaries, surprises, family adventures: tell us what you’d love and we’ll arrange it."
        image={images.familySunset}
      />
    </PageTransition>
  )
}
