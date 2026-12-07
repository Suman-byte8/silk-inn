import { images } from './images'

/** Event types hosted at Silk Inn (shown on /events and as chips on the home page). */
export const eventTypes = [
  {
    slug: 'weddings',
    title: 'Weddings & Receptions',
    text: 'Receptions in the banquet hall, with festive lighting and in-house catering.',
    image: images.frontLightsTall,
  },
  {
    slug: 'birthdays',
    title: 'Birthdays',
    text: 'Balloon décor, a cake table and a buffet everyone enjoys.',
    image: images.birthdayArch,
  },
  {
    slug: 'anniversaries',
    title: 'Anniversaries',
    text: 'A quiet dinner for two or a celebration with family and friends.',
    image: images.restaurantCanopy,
  },
  {
    slug: 'corporate',
    title: 'Corporate Meets & Conferences',
    text: 'Banquet hall seating for meetings, presentations and conferences.',
    image: images.corporateMeet,
  },
  {
    slug: 'private-parties',
    title: 'Private Parties',
    text: 'Parties at the rooftop bar or in the banquet hall, planned around your guest list.',
    image: images.barUmbrellas,
  },
  {
    slug: 'family',
    title: 'Family Functions',
    text: 'Naming ceremonies, reunions and festival lunches.',
    image: images.birthdayBalloons,
  },
]

/** Seasonal specials the hotel has run. */
export const festivalSpecials = ['Durga Puja', 'Jamai Sasthi special menu', 'Eid special menu']

export const eventGallery = [
  images.banquetHallWide,
  images.birthdayBalloons,
  images.buffet,
  images.womensGathering,
  images.banquetHallLong,
  images.corporateAudience,
]
