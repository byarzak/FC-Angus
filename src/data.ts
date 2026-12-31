export const farm = {
  name: 'FC Agnes',
  tagline: 'Family cattle, bold futures',
  location: 'Stockton, Illinois',
  phone: '(555) 555-0199',
  email: 'hello@fcagnes.example',
  address: '1234 Harvest Road, Stockton, IL 61277',
  hours: [
    ['Monday', '8:00 AM – 5:00 PM'],
    ['Tuesday', '8:00 AM – 5:00 PM'],
    ['Wednesday', '8:00 AM – 5:00 PM'],
    ['Thursday', '8:00 AM – 5:00 PM'],
    ['Friday', '8:00 AM – 5:00 PM'],
    ['Saturday', '9:00 AM – 1:00 PM'],
    ['Sunday', 'Closed'],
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
  { value: '38', label: 'Years on the land' },
  { value: '120+', label: 'Cattle in the herd' },
  { value: '14', label: 'Breed lines' },
  { value: '4', label: 'Generations strong' },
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
    name: 'Harold Agnes',
    role: 'Founder',
    detail: 'Started the herd in 1988 with a small herd and a big belief.',
  },
  {
    name: 'Margaret Agnes',
    role: 'Co-founder',
    detail: 'Built the farm into a family operation with care for land and livestock.',
  },
  {
    name: 'Tom Agnes',
    role: 'Herd manager',
    detail: 'Leads daily care, breeding decisions and pasture management.',
  },
  {
    name: 'Sarah Agnes',
    role: 'Sales & events',
    detail: 'Connects the farm with buyers, tours and the community.',
  },
]
