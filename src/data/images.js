/**
 * Centralised image library.
 *
 * These are TEMPORARY stock photographs (Unsplash) chosen for a consistent
 * tropical-garden farmstay mood. Replace them with the property's own
 * photography by changing `src` to a local path, e.g. '/images/pool.jpg'
 * (files placed in /public/images). Every component reads images from here.
 *
 * - Unsplash entries use `id` and are served responsively via utils/image.js
 * - Local entries use `src` and are served as-is
 */

const u = (id, alt) => ({ id, alt })

export const images = {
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
