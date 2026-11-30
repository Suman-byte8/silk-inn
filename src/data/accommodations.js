import { images } from './images'

/**
 * Accommodation catalogue.
 *
 * TODO(client): these four stays are SAMPLE entries that define the layout.
 * Replace names, descriptions, capacity, bed types and amenities with the
 * property's real room inventory. Add `price` only when real pricing exists.
 * Pages, the navigation dropdown and enquiry forms update automatically.
 */
export const accommodations = [
  {
    slug: 'pool-villa',
    name: 'The Pool Villa',
    category: 'Villa',
    tagline: 'Private water, palm shade and long, slow afternoons',
    summary:
      'A secluded villa that opens onto its own still pool, framed by palms and planted courtyards. Made for couples and small families who want privacy without giving up the garden.',
    description: [
      'Floor-to-ceiling glass pulls the garden into the bedroom, and mornings start with the light moving across the water. The villa has its own sun deck, a shaded lounge and enough room to spread out for a long weekend.',
      'Breakfast can be served on your deck, and our team can arrange private poolside dinners, celebrations or a quiet evening with nothing planned at all.',
    ],
    capacity: { adults: 2, children: 2, label: 'Up to 4 guests' },
    bed: 'King bed',
    view: 'Private pool & garden',
    amenities: ['Private pool', 'Sun deck', 'Air conditioning', 'En-suite bathroom', 'Wi-Fi', 'In-villa dining'],
    highlights: [
      'Your own pool and deck, screened by tropical planting',
      'Glass-walled bedroom that opens to the water',
      'Private dining set up on request',
    ],
    hero: images.villaReflection,
    gallery: [images.villaReflection, images.roomModern, images.poolDeck, images.gardenPool],
    price: null,
  },
  {
    slug: 'garden-cottage',
    name: 'Garden Cottage',
    category: 'Cottage',
    tagline: 'Linen, timber and a veranda in the flowers',
    summary:
      'A cottage tucked among flowering beds and fruit trees, with a shaded veranda for coffee, books and birdsong. Simple, warm and quietly considered.',
    description: [
      'Natural textures, soft linen and timber floors make the cottage feel like a home in the countryside. The veranda faces the garden: it is the best seat for the first cup of tea and the last light of the day.',
      'It is a short walk from the pool, the kitchen garden and the dining terrace, so everything is close but nothing feels crowded.',
    ],
    capacity: { adults: 2, children: 1, label: 'Up to 3 guests' },
    bed: 'King or twin beds',
    view: 'Flower garden',
    amenities: ['Private veranda', 'Garden view', 'Air conditioning', 'En-suite bathroom', 'Wi-Fi', 'Tea & coffee'],
    highlights: [
      'Veranda that opens onto the flower garden',
      'Close to the pool and dining terrace',
      'A calm base for couples and solo travellers',
    ],
    hero: images.roomCurtains,
    gallery: [images.roomCurtains, images.gardenPath, images.coffee, images.wildflowers],
    price: null,
  },
  {
    slug: 'farmhouse-suite',
    name: 'Farmhouse Suite',
    category: 'Suite',
    tagline: 'Room for the whole family, close to the fields',
    summary:
      'A generous, timber-warm suite designed for families and friends travelling together, with space to gather and windows facing the farm.',
    description: [
      'The suite pairs a spacious bedroom with a separate sitting area, so families can spread out and gather in the same place. Warm wood, low lamps and deep windows keep it cosy after dark.',
      'Children love the walks to the kitchen garden and the farm. Parents love that the pool and the dining terrace are a few minutes away.',
    ],
    capacity: { adults: 4, children: 2, label: 'Up to 6 guests' },
    bed: 'King bed + twin beds',
    view: 'Farm & fields',
    amenities: ['Separate sitting area', 'Family friendly', 'Air conditioning', 'En-suite bathroom', 'Wi-Fi', 'Extra bedding'],
    highlights: [
      'Separate living space for families and groups',
      'Close to the kitchen garden and farm walks',
      'Warm timber interiors with soft lighting',
    ],
    hero: images.roomTimber,
    gallery: [images.roomTimber, images.lodgePool, images.barnSunset, images.brunchSpread],
    price: null,
  },
  {
    slug: 'canopy-retreat',
    name: 'Canopy Retreat',
    category: 'Retreat',
    tagline: 'Wake above the mist, in the quiet of the trees',
    summary:
      'Our most secluded stay, with a sleeping deck that faces open sky and rolling hills. Made for anniversaries, honeymoons and anyone who wants to switch off.',
    description: [
      'The retreat sits apart from everything else, with a deck that looks out over the treetops toward the hills. On clear nights the stars are the main event, and on cool mornings the mist settles in the valley below.',
      'We can set up a candlelit dinner on the deck, a sunrise breakfast, or a surprise for someone special.',
    ],
    capacity: { adults: 2, children: 0, label: 'Up to 2 guests' },
    bed: 'King bed',
    view: 'Hills & treetops',
    amenities: ['Open-air deck', 'Secluded setting', 'Air conditioning', 'En-suite bathroom', 'Wi-Fi', 'Romantic set-ups'],
    highlights: [
      'Secluded deck with long views over the hills',
      'Ideal for honeymoons and anniversaries',
      'Private dinners and surprises arranged on request',
    ],
    hero: images.roomDeck,
    gallery: [images.roomDeck, images.mistyForest, images.forestPath, images.hillsSunset],
    price: null,
  },
]

export const accommodationCategories = ['All', ...new Set(accommodations.map((a) => a.category))]

export const getAccommodation = (slug) => accommodations.find((a) => a.slug === slug)
