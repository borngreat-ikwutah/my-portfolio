export type Screen = {
  name: string
  image: string
  href: string
  caption: string
}

const SCREENS: Screen[] = [
  {
    name: 'TechIgnite ’26',
    image: '/screens/techignite.webp',
    href: 'https://techignite.net',
    caption: 'GDG on Campus, University of Uyo',
  },
  {
    name: 'Chepaticket',
    image: '/screens/chepaticket.webp',
    href: 'https://chepaticket.com',
    caption: 'Events, trips, and tickets',
  },
  {
    name: 'Gigitright',
    image: '/screens/gigitright.webp',
    href: 'https://gigitright.com',
    caption: 'Freelance marketplace for African talent',
  },
  {
    name: 'Paxi',
    image: '/screens/paxi.webp',
    href: 'https://paxi.ng',
    caption: 'Bill payments, airtime, and utilities',
  },
]

export default SCREENS
