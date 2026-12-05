import { images } from './images'

/** Event types. TODO(client): confirm which event types are hosted. */
export const eventTypes = [
  {
    slug: 'weddings',
    title: 'Weddings',
    text: 'Garden ceremonies, flower-lined aisles and receptions that carry on under the stars.',
    image: images.frontLightsTall,
  },
  {
    slug: 'birthdays',
    title: 'Birthdays',
    text: 'Milestone birthdays and children’s parties with space to play and food everyone loves.',
    image: images.birthdayArch,
  },
  {
    slug: 'anniversaries',
    title: 'Anniversaries',
    text: 'An intimate dinner for two or a celebration with everyone who matters.',
    image: images.weddingHands,
  },
  {
    slug: 'corporate',
    title: 'Corporate Events',
    text: 'Offsites, team retreats and meetings away from the city, with fresh air between sessions.',
    image: images.corporateMeet,
  },
  {
    slug: 'private-parties',
    title: 'Private Parties',
    text: 'Poolside evenings, festive gatherings and parties planned around your guest list.',
    image: images.barUmbrellas,
  },
  {
    slug: 'family',
    title: 'Family Gatherings',
    text: 'Reunions, naming ceremonies and long family lunches at one shared table.',
    image: images.birthdayBalloons,
  },
]

export const eventGallery = [
  images.banquetHallWide,
  images.birthdayBalloons,
  images.buffet,
  images.womensGathering,
  images.banquetHallLong,
  images.corporateAudience,
]
