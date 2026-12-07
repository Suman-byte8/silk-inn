import { AirVent, BedDouble, BellRing, Coffee, ConciergeBell, CookingPot, DoorOpen, SquareParking, WashingMachine, Wifi } from 'lucide-react'

/**
 * Room categories shown on /rooms. Only verified facts: AC rooms and suites,
 * some with balconies, kitchen in some rooms. No prices.
 * TODO-SILKINN: replace these three cards with the real room categories:
 * name, size, bed type, occupancy and a photo for each.
 */
export const roomTypes = [
  {
    title: 'Rooms',
    icon: BedDouble,
    text: 'Air-conditioned rooms that guests describe as spacious, clean and modern.',
    features: ['Air conditioning', 'Free Wi-Fi', 'Room service'],
  },
  {
    title: 'Suites',
    icon: DoorOpen,
    text: 'More room to spread out, for families and longer stays.',
    features: ['Air conditioning', 'Free Wi-Fi', 'Room service'],
  },
  {
    title: 'Balcony & kitchen rooms',
    icon: CookingPot,
    text: 'Some rooms come with a balcony, and some with a kitchen. Ask us which are free for your dates.',
    features: ['Balcony in some rooms', 'Kitchen in some rooms'],
  },
]

/** Included with every stay (Google Hotels amenities). */
export const stayIncludes = [
  { icon: Coffee, label: 'Free breakfast buffet' },
  { icon: Wifi, label: 'Free Wi-Fi' },
  { icon: AirVent, label: 'Air conditioning' },
  { icon: ConciergeBell, label: 'Room service' },
  { icon: BellRing, label: '24-hour front desk' },
  { icon: WashingMachine, label: 'Laundry service' },
  { icon: SquareParking, label: 'Parking' },
]
