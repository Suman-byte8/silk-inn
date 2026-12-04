/**
 * Centralised image library. Every component reads images from here.
 *
 * PROPERTY PHOTOS are web-sized WebP files in src/assets/optimized/<folder>/,
 * named <folder>-NN-<width>.webp at 640 / 1280 / 1920px wide (the full-size
 * originals are not kept in the project). To add a photo, export it at those
 * widths with the same naming (e.g. bar-12-640.webp, bar-12-1280.webp…) and
 * reference it below with photo('bar-12', 'Alt text').
 *
 * STOCK PHOTOS (Unsplash, `u(...)`) are TEMPORARY and remain only where no
 * property photo exists yet: rooms, pool, gardens and nature.
 */

const optimized = import.meta.glob('../assets/optimized/**/*.webp', { eager: true, import: 'default' })

/** name ('bar-13') → [{ w, url }] sorted by width */
const variantsByName = {}
for (const [path, url] of Object.entries(optimized)) {
  const [, name, w] = path.match(/([^/]+)-(\d+)\.webp$/)
  ;(variantsByName[name] ??= []).push({ w: Number(w), url })
}
for (const list of Object.values(variantsByName)) list.sort((a, b) => a.w - b.w)

function photo(name, alt) {
  const variants = variantsByName[name]
  if (!variants) throw new Error(`images.js: no optimized copies found for "${name}" in src/assets/optimized`)
  return { id: name, variants, alt }
}

const u = (id, alt) => ({ id, alt })

export const images = {
  // ── Property photos ───────────────────────────────────────────────────────
  heroFacade: photo('silk-inn-hero', 'Silk Inn at dusk, with views of the lobby, a twin room and the restaurant'),

  // Front & exterior
  frontPalmLights: photo('front-01', 'Silk Inn entrance beside a palm wrapped in lights'),
  frontEntrance: photo('front-02', 'The illuminated Silk Inn entrance and porch at night'),
  frontPalmNight: photo('front-03', 'Silk Inn at night, framed by palm fronds'),
  frontFacadeNight: photo('front-04', 'The lit facade and front steps of Silk Inn'),
  frontFestive: photo('front-05', 'Silk Inn dressed in lights for a celebration'),
  frontLightsWide: photo('front-06', 'Silk Inn covered in fairy lights for a wedding evening'),
  frontLightsTall: photo('front-07', 'The Silk Inn building glowing with festive lights'),

  // Reception & lobby
  receptionDesk: photo('reception-01', 'The Silk Inn front desk'),
  lobby: photo('reception-02', 'Lobby lounge with teal armchairs and marble floors'),
  lobbyDecorated: photo('reception-03', 'The lobby dressed in red drapes for a celebration'),

  // Restaurant
  restaurantRoundTable: photo('restaurant-01', 'Round table set for a group in the restaurant'),
  restaurantBooths: photo('restaurant-02', 'Restaurant booths beneath pendant lights'),
  restaurantBanquette: photo('restaurant-03', 'Leather banquette seating laid for dinner'),
  restaurantPartition: photo('restaurant-04', 'Booth seating beside a timber-slatted partition'),
  restaurantWindow: photo('restaurant-05', 'Window tables in the restaurant'),
  restaurantLongView: photo('restaurant-06', 'A long view through the restaurant'),
  restaurantHall: photo('restaurant-07', 'The restaurant with tables laid along the banquette'),
  restaurantDrapes: photo('restaurant-08', 'Restaurant dressed in red drapes for an occasion'),
  restaurantDrapesWide: photo('restaurant-09', 'Tables set beneath red drapes in the restaurant'),
  restaurantCanopy: photo('restaurant-10', 'Private dining corner under a red-fringed canopy'),

  // Rooftop bar
  barCounter: photo('bar-01', 'The backlit bar counter and stocked shelves'),
  barRooftopView: photo('bar-02', 'Rooftop bar seating with views over the town'),
  barSunset: photo('bar-03', 'Rooftop lounge seating at sunset'),
  barLounge: photo('bar-04', 'High tables by the rooftop windows'),
  barScreen: photo('bar-05', 'Booth seating with a big screen for match nights'),
  barNight: photo('bar-06', 'Guests at the rooftop bar at night'),
  barGraffiti: photo('bar-08', 'Bar counter beside a bold painted mural'),
  barNightTables: photo('bar-09', 'Rooftop tables glowing after dark'),
  barUmbrellas: photo('bar-10', 'Colourful paper umbrellas over the rooftop bar at night'),
  barEntrance: photo('bar-11', 'The neon-lit entrance to the bar'),

  // Food & drinks
  mocktail: photo('food-01', 'A fruit mocktail garnished with a paper umbrella'),
  layeredShake: photo('food-02', 'A layered blue and pink shake'),
  cocktail: photo('food-03', 'A chilled drink served in a coupe glass'),
  kebabPlatter: photo('food-04', 'Green herb kebabs with mint chutney'),
  tandooriPlatter: photo('food-05', 'Tandoori platter with onion rings and lime'),
  tandooriChicken: photo('food-06', 'Tandoori chicken served on a long platter'),
  baoBuns: photo('food-07', 'Bao buns with a dipping sauce'),
  chilliChicken: photo('food-08', 'A crispy chilli starter with sesame and spring onion'),
  stirFry: photo('food-09', 'A stir-fry with cashews and peppers'),
  thali: photo('food-10', 'A festive thali spread with flowers, seen from above'),
  momos: photo('food-11', 'Steamed momos with a vegetable garnish'),
  foodSpread: photo('food-13', 'A spread of starters shared across the table'),
  dessert: photo('food-14', 'A dessert topped with ice cream and a raspberry'),
  cutlets: photo('food-16', 'Crisp cutlets on a banana leaf with lime'),
  tandooriCloseUp: photo('food-17', 'Close-up of chargrilled tandoori chicken'),

  // Functions & banquet hall
  corporateMeet: photo('functions-01', 'A corporate meet in the banquet hall'),
  buffet: photo('functions-03', 'Guests at the buffet during a function'),
  conferenceSpeech: photo('functions-05', 'A speaker addressing guests at a conference'),
  groupPhoto: photo('functions-08', 'Guests gathered for a group photograph'),
  womensGathering: photo('functions-10', 'Guests gathered at a ladies’ get-together'),
  corporateAudience: photo('functions-07', 'A full audience at a corporate event'),
  birthdayBalloons: photo('functions-11', 'Family birthday celebration with gold balloons'),
  banquetHallWide: photo('banquette-01', 'The banquet hall set with dressed round tables'),
  banquetHall: photo('banquette-02', 'Banquet hall laid with blue tables and chandeliers'),
  birthdayArch: photo('banquette-03', 'Balloon arch and cake table set up for a birthday'),
  banquetHallLong: photo('banquette-05', 'A long view of the banquet hall set for an event'),

  // ── Stock photos (temporary) ──────────────────────────────────────────────
  // Property
  heroPool: u('1520250497591-112f2f40a3f4', 'Palm-fringed swimming pool with mountains rising behind the resort'),
  villaReflection: u('1596178065887-1198b6148b2b', 'Villa reflected in a still pool beneath tall palms'),
  lodgePool: u('1566073771259-6a8506099945', 'Timber lodge with loungers beside a calm pool'),
  gardenPool: u('1576013551627-0cc20b96c2a7', 'Stone-edged pool surrounded by a cypress garden'),
  poolDeck: u('1584132967334-10e028bd69f7', 'Wooden deck and infinity pool under shady trees'),
  gardenPath: u('1585320806297-9794b3e4eeae', 'Garden path lined with flowering shrubs'),
  courtyard: u('1535827841776-24afc1e255ac', 'Courtyard pool framed by palms and terraces'),
  poolDusk: u('1571896349842-33c89424de2d', 'Poolside terrace glowing at dusk'),
  poolAerial: u('1562790351-d273a961e0e9', 'Aerial view of a curving pool among palms'),

  // Rooms
  roomTimber: u('1611892440504-42a792e24d32', 'Warm timber bedroom with soft lighting'),
  roomCurtains: u('1582719478250-c89cae4dc85b', 'Bedroom with linen curtains and garden light'),
  roomModern: u('1578683010236-d716f9a3f461', 'Light-filled bedroom with glass walls'),
  roomDeck: u('1596394516093-501ba68a0ba6', 'Open-air bed on a deck overlooking misty mountains'),
  roomClassic: u('1618773928121-c32242e63f39', 'Calm bedroom with crisp white linen'),
  roomLounge: u('1590490360182-c33d57733427', 'Bedroom with a sitting area and warm lamps'),

  // Nature & farm
  hillsSunset: u('1472214103451-9374bd1c798e', 'Green hills glowing at sunset'),
  barnSunset: u('1500076656116-558758c991c1', 'Farmhouse and barn at golden hour'),
  fieldsSunset: u('1500382017468-9049fed747ef', 'Golden fields under the setting sun'),
  mistyForest: u('1418065460487-3e41a6c84dc5', 'Mist drifting over a pine forest'),
  forestPath: u('1441974231531-c6227db76b6e', 'Sunlit forest trail'),
  wildflowers: u('1465146344425-f00d5f5c8f07', 'Meadow of wild poppies'),
  seedlings: u('1466692476868-aef1dfb1e735', 'Seedlings sprouting in a tray'),
  greenhouse: u('1516253593875-bd7ba052fbc5', 'Greenhouse full of growing vegetables'),
  harvest: u('1464226184884-fa280b87c399', 'Freshly harvested carrots, gourds and chillies'),
  gardening: u('1416879595882-3373a0480b5b', 'Hands-on gardening with soil and trowel'),
  produce: u('1488459716781-31db52582fe9', 'Colourful fresh fruit and vegetables'),

  // Dining
  diningTable: u('1414235077428-338989a2e8c0', 'Plated dinner on a candlelit table'),
  brunchSpread: u('1424847651672-bf20a4b0982b', 'Breakfast spread shared at a wooden table'),
  platedFood: u('1504674900247-0877df9cc836', 'Plates of grilled meat, greens and spices'),
  colourfulPlates: u('1543353071-873f17a7a088', 'Colourful plates of fresh salads from above'),
  saladBar: u('1498837167922-ddd27525d352', 'Fresh vegetables and grains laid out in bowls'),
  saladBowl: u('1540189549336-e6e99c3679fe', 'Bright salad bowl with seeds and greens'),
  terraceDining: u('1559339352-11d035aa65de', 'Terrace dining with views to the water'),
  chefPrep: u('1551218808-94e220e084d2', 'Chef chopping fresh herbs'),
  coffee: u('1509042239860-f550ce710b93', 'Coffee beside potted herbs'),

  // Events & people
  weddingAisle: u('1469371670807-013ccf25f16a', 'Flower-lined outdoor wedding aisle'),
  weddingHands: u('1465495976277-4387d4b0b4c6', 'Couple holding hands with a bridal bouquet'),
  longTable: u('1519225421980-715cb0215aed', 'Long celebration table dressed with flowers'),
  balloons: u('1530103862676-de8c9debad1d', 'Colourful balloons at a birthday party'),
  eventHall: u('1464366400600-7168b8af9bc3', 'Banquet tables set for a reception'),
  conference: u('1511578314322-379afb476865', 'Conference room set for a corporate event'),
  banquet: u('1519167758481-83f550bb49b3', 'Chandelier-lit banquet hall'),
  tableFlowers: u('1511795409834-ef04bbd61622', 'Dinner table dressed with flowers and glassware'),
  friendsToast: u('1527529482837-4698179dc6ce', 'Friends raising a toast under festoon lights'),
  familySunset: u('1511632765486-a01980e01a18', 'Family embracing at sunset'),
  tentView: u('1504280390367-361c6d9f38f4', 'View from a tent towards the trees'),
}

export default images
