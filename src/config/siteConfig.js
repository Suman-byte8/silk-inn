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
    name: 'Silk Inn',
    tagline: 'Farmstay & Resort',
    // Used for meta descriptions and Open Graph previews.
    description:
      'Silk Inn is a farmstay and resort retreat of garden stays, open skies, farm-to-table dining and unhurried hospitality, made for families, couples and celebrations.',
    logo: '/apple-touch-icon.png',
    siteUrl: '', // TODO: production URL, e.g. 'https://www.silkinn.com' (used for Open Graph)
    // Optional hero video. Leave null to use the hero photograph.
    // Example: { src: '/media/hero.mp4', poster: '/media/hero-poster.jpg' }
    heroVideo: null,
  },

  contact: {
    phone: '+91 00000 00000', // TODO: display format
    whatsapp: '910000000000', // TODO: digits only, including country code (no +, spaces or dashes)
    email: 'hello@silkinn.example', // TODO
    responseNote: 'Our reservations team replies to every enquiry personally.',
  },

  address: {
    line1: 'Property address line', // TODO
    line2: '', // TODO: optional (area / landmark)
    city: 'City', // TODO
    state: 'State', // TODO
    postalCode: '000000', // TODO
    country: 'India', // TODO: confirm
  },

  location: {
    // Either set coordinates or a mapQuery (or both). Used for the embedded map
    // and the "Get Directions" link.
    coordinates: null, // TODO: e.g. { lat: 26.7271, lng: 88.3953 }
    mapQuery: '', // TODO: e.g. 'Silk Inn, City, State'
    googleMapsUrl: '', // TODO: share link of the Google Maps listing (preferred for directions)
    // Verified nearby places only, e.g.
    // { name: 'Bagdogra Airport', type: 'Airport', distance: '18 km', time: '35 min' }
    nearby: [], // TODO
  },

  // Leave a network empty ('') to hide it everywhere on the site.
  social: {
    instagram: '', // TODO
    facebook: '', // TODO
    youtube: '', // TODO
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
    restaurantName: 'The Orchard Table', // TODO: confirm restaurant name
    // TODO: sample hours. Replace with the real schedule.
    hours: [
      { label: 'Breakfast', time: '7:30 am – 10:30 am' },
      { label: 'Lunch', time: '12:30 pm – 3:30 pm' },
      { label: 'Dinner', time: '7:30 pm – 10:30 pm' },
    ],
    hoursNote: 'Private and in-villa dining can be arranged on request.',
  },

  events: {
    // Shown wherever capacity would appear. Replace with real figures when known.
    capacityNote: 'Guest capacity shared on enquiry', // TODO
    // Only add packages with confirmed details. The section stays hidden while empty.
    // { name: 'Intimate Wedding', description: '…', includes: ['…'], price: '' }
    packages: [],
  },

  reviews: {
    // Real guest reviews only. The testimonial section stays hidden while empty.
    // { quote: '…', name: 'Guest name', detail: 'Stayed in the Pool Villa', source: 'Google' }
    testimonials: [],
    googleReviewsUrl: '', // TODO: link to the Google reviews page
  },

  legal: {
    privacyLastUpdated: 'November 2026',
  },
}

export default siteConfig
