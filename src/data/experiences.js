import { images } from './images'

/**
 * Experiences offered at the property.
 * TODO(client): confirm each experience is available. Remove any that are not.
 */
export const experiences = [
  {
    slug: 'pool',
    title: 'The Pool',
    kicker: 'Swim & unwind',
    description: 'Lazy laps, cold drinks and loungers under the palms. The pool is the heart of slow afternoons here.',
    image: images.poolAerial,
  },
  {
    slug: 'nature',
    title: 'Nature Trails',
    kicker: 'Walk the land',
    description: 'Morning walks through woodland and open fields, with birdsong and the soft light before the day warms up.',
    image: images.forestPath,
  },
  {
    slug: 'farm',
    title: 'Farm Life',
    kicker: 'Seed to plate',
    description: 'Visit the kitchen garden, pick what is in season and see where your dinner begins.',
    image: images.greenhouse,
  },
  {
    slug: 'outdoor-dining',
    title: 'Outdoor Dining',
    kicker: 'Under open skies',
    description: 'Long tables, festoon lights and food shared the way it should be: slowly, and with good company.',
    image: images.barRooftopView,
  },
  {
    slug: 'family',
    title: 'Family Getaways',
    kicker: 'Space to roam',
    description: 'Open lawns, farm walks and room to run, so children explore while grown-ups finally sit down.',
    image: images.familySunset,
  },
  {
    slug: 'romance',
    title: 'Romantic Stays',
    kicker: 'Just the two of you',
    description: 'Private dinners, quiet corners and sunsets by the water, arranged so that nothing interrupts.',
    image: images.poolDeck,
  },
  {
    slug: 'leisure',
    title: 'Slow Leisure',
    kicker: 'Nowhere to be',
    description: 'A book on the veranda, coffee in the garden, an afternoon nap. Time here is yours to waste beautifully.',
    image: images.coffee,
  },
  {
    slug: 'outdoors',
    title: 'Outdoor Evenings',
    kicker: 'After the sun sets',
    description: 'Cool evenings outdoors, stories under the stars and the quiet you only find far from the city.',
    image: images.barNightTables,
  },
]

/** The six experiences featured on the home page. */
export const featuredExperiences = experiences.filter((e) =>
  ['farm', 'pool', 'outdoor-dining', 'family', 'romance', 'nature'].includes(e.slug),
)
