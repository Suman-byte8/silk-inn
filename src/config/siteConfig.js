/**
 * ───────────────────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION: single source of truth for all business information.
 *
 *  Every value marked  `// TODO`  is a PLACEHOLDER. Replace it with the
 *  property's real details before launch. Components read from this file
 *  only, so contact details never need to be edited anywhere else.
 *
 *  While running `npm run dev`, a small notice in the bottom-left corner
 *  lists any placeholders that are still unset (see utils/contact.js).
 * ───────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  brand: {
    name: 'Hotel Silk Inn', // used in headings, titles and the footer
    shortName: 'Silk Inn', // used in running text
    established: 2021, // shown as "Estd. 2021"
    tagline: 'Hotel · Restaurant · Rooftop Bar · Banquets',
    // Home page <title> (other pages pass their own full title).
    seoTitle: 'Hotel Silk Inn Malda | Rooms, Restaurant, Rooftop Bar & Banquet Hall',
    // Default meta description and Open Graph description (keep under ~155 characters).
    description:
      'Hotel Silk Inn in Sunny Park, Malda: AC rooms & suites, free breakfast, Indian & Chinese restaurant, rooftop bar and banquet hall for events.',
    // Short description shown in the footer.
    blurb:
      'A city-centre hotel in Sunny Park, Malda, with comfortable rooms and suites, an all-day restaurant, a rooftop bar and a banquet hall.',
    logo: '/apple-touch-icon.png',
    siteUrl: 'https://hotelsilkinn.com', // used for Open Graph
    // Optional hero video. Leave null to use the hero photograph.
    // Example: { src: '/media/hero.mp4', poster: '/media/hero-poster.jpg' }
    heroVideo: null,
  },

  contact: {
    phone: '093320 08620', // display format; a leading 0 is dialled as +91
    // TODO-SILKINN: confirm this is the hotel's WhatsApp Business number (it differs from the main phone).
    whatsapp: '919101258406', // digits only, including country code (no +, spaces or dashes)
    email: 'info@hotelsilkinn.com',
    responseNote: 'Our reservations team replies to every enquiry personally.',
  },

  address: {
    line1: 'Shimultala',
    line2: 'Sunny Park',
    city: 'Malda',
    state: 'West Bengal',
    postalCode: '732101',
    country: 'India',
  },

  location: {
    // Either set coordinates or a mapQuery (or both). Used for the embedded map
    // and the "Get Directions" link.
    coordinates: { lat: 25.00473179458169, lng: 88.12922597525304 },
    mapQuery: '', // TODO: e.g. 'Silk Inn, City, State'
    googleMapsUrl: '', // TODO: share link of the Google Maps listing (preferred for directions)
    // Verified nearby places only (distances from Google).
    nearby: [
      { name: 'Ghorapir Bazar', type: 'Market', time: 'About 5 min walk' },
      { name: 'Malda Airport', type: 'Airport', time: 'About 11 min walk' },
      { name: 'Malda Museum', type: 'Museum', distance: 'About 2 km' },
      { name: 'Malda Town Railway Station', type: 'Railway station', distance: 'About 3 km' },
    ],
  },

  // Leave a network empty ('') to hide it everywhere on the site.
  social: {
    instagram: 'https://www.instagram.com/hotel.silkinn',
    facebook: 'https://www.facebook.com/hotelsilkinn',
    youtube: '',
  },

  stay: {
    checkIn: '10:00 AM',
    checkOut: '9:00 AM',
  },

  enquiry: {
    /**
     * How enquiry forms are delivered:
     *  - 'whatsapp': opens WhatsApp with a pre-filled, formatted message (default)
     *  - 'email':    opens the guest's email app with a pre-filled message
     *  - 'endpoint': POSTs JSON to `endpoint` (Formspree, a CRM webhook, your API…)
     * With 'whatsapp', guests can also choose "Send via Email" when an email is set.
     */
    method: 'whatsapp',
    // Show the "Send via Email" option. Off until email enquiries are set up.
    allowEmail: false,
    endpoint: '', // e.g. 'https://formspree.io/f/xxxxxxx'
    categories: [
      'Stay Booking',
      'Wedding',
      'Birthday / Anniversary',
      'Corporate Event',
      'Private Celebration',
      'Private Dining',
      'General Enquiry',
    ],
  },

  dining: {
    restaurantName: 'The Restaurant at Silk Inn', // TODO-SILKINN: confirm restaurant name, if any
    hours: [{ label: 'Open daily', time: '11:00 am – 11:00 pm' }],
    hoursNote: 'Breakfast is a free buffet for in-house guests. Private dining on request.',
    zomatoUrl: '', // TODO-SILKINN: paste the exact Zomato URL (the line shows without a link while empty)
    bar: {
      name: '', // TODO-SILKINN: rooftop bar name, if any
      hours: '', // TODO-SILKINN: rooftop bar hours (hidden while empty)
    },
  },

  events: {
    // TODO-SILKINN: banquet hall capacity and number of halls.
    capacityNote: 'Ask us about capacity for your guest list.',
    // TODO-SILKINN: event packages. Only add packages with confirmed details; the section stays hidden while empty.
    // { name: 'Intimate Wedding', description: '…', includes: ['…'], price: '' }
    packages: [],
  },

  reviews: {
    // Public Google rating. Update occasionally; keep the count rounded ("1,100+").
    rating: { score: '4.4', count: '1,100+', source: 'Google' },
    // Real Google reviews only. The first three appear on the home page.
    // TODO-SILKINN: owner to confirm consent to display reviewer names
    testimonials: [
      { quote: 'Staff behaviour, food and homely atmosphere of the hotel is praiseworthy.', source: 'Google review' },
      { quote: 'Wonderful staff. Well maintained. Good food.', name: 'Subarna D.', source: 'Google review' },
      { quote: 'Location, rooms, service and food quality, every time is awesome.', source: 'Google review' },
      {
        quote: 'The environment was perfect… the quality of the food was quite good. They maintained cleanliness and discipline.',
        name: 'Arnab D.',
        source: 'Google review',
      },
      { quote: 'Staff behaviour awesome, food superb as expected since inception.', name: 'Prasenjit R.', source: 'Google review' },
    ],
    googleReviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Silk+Inn+Sunny+Park+Malda',
  },

  legal: {
    privacyLastUpdated: 'November 2026',
  },
}

export default siteConfig
