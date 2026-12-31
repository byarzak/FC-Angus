export const farm = {
  name: 'FC Angus',
  tagline: 'Angus cattle. Proven purpose.',
  location: 'Freeport, Illinois',
  phone: 'Available upon inquiry',
  email: 'Use the inquiry form',
  address: 'Freeport, Illinois',
  hours: [
    ['Visits', 'By appointment'],
    ['Sales', 'By inquiry'],
  ] as [string, string][],
}

export type Service = {
  icon: string
  title: string
  description: string
  detail: string
}

export const services: Service[] = [
  {
    icon: 'beef',
    title: 'Cattle sales',
    description: 'We sell quality bred cattle from our herd.',
    detail: 'Direct from farm to buyer — health papers, photos and delivery arranged.',
  },
  {
    icon: 'dna',
    title: 'Breeding program',
    description: 'Purposeful breeding for strong, healthy, market-ready cattle.',
    detail: 'Selection, mating and herd management focused on herd health and productivity.',
  },
  {
    icon: 'map',
    title: 'Farm tours',
    description: 'Walk the pasture and see the herd in action.',
    detail: 'Guided tours for schools, groups and families — schedule a visit.',
  },
  {
    icon: 'sprout',
    title: 'Feed & care',
    description: 'Pasture, mineral and routine care for every animal.',
    detail: 'Managed grazing, nutrition plans and daily health checks.',
  },
]

export const stats = [
  { value: 'Angus', label: 'Breed focus' },
  { value: 'Illinois', label: 'Midwest roots' },
  { value: 'Sales', label: 'Cattle consignments' },
  { value: 'Breeding', label: 'Purposeful genetics' },
]

export const herd = [
  {
    name: 'Dusty',
    breed: 'Angus',
    image: '/cattle-1.jpg',
  },
  {
    name: 'Willow',
    breed: 'Hereford',
    image: '/cattle-1.jpg',
  },
  {
    name: 'Juniper',
    breed: 'Charolais',
    image: '/cattle-1.jpg',
  },
  {
    name: 'Maple',
    breed: 'Simmental',
    image: '/cattle-1.jpg',
  },
]

export const family = [
  {
    name: 'Kevin Krahmer',
    role: 'Manager & cattle consignor',
    detail: 'Associated with FC Angus, LLC and its active Angus cattle operation in Freeport, Illinois.',
  },
]
