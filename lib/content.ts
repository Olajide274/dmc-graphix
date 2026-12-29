export const site = {
  name: 'DMC Graphix Studios',
  location: 'Kaduna, Nigeria',
  whatsappUrl:
    'https://wa.me/2347038396984?text=Hello%20DMC%2C%20I%20would%20like%20to%20start%20a%20project.',
  whatsappLabel: 'Message on WhatsApp',
} as const

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
] as const

export type Work = {
  name: string
  kind: 'Graphic design' | 'Concept commercial'
  src: string
  width: number
  height: number
  alt: string
}

export type ConceptCommercial = Work & {
  blurb: string
  videoUrl?: string
}

const designFitLife: Work = {
  name: 'FitLife Fitness Hub',
  kind: 'Graphic design',
  src: '/images/design-fitlife.jpg',
  width: 764,
  height: 1024,
  alt: 'FitLife Fitness Hub flyer: a smiling woman in workout clothes beside the words Get Fit. Stay Healthy. Live Better.',
}

const designBizGrow: Work = {
  name: 'BizGrow Consultants',
  kind: 'Graphic design',
  src: '/images/design-bizgrow.jpg',
  width: 764,
  height: 1024,
  alt: 'BizGrow Consultants flyer: a glass office tower below a rising chart logo and the words Grow Your Business Smarter.',
}

const designBakery: Work = {
  name: 'Sweet Delights Bakery',
  kind: 'Graphic design',
  src: '/images/design-bakery.jpg',
  width: 1054,
  height: 1492,
  alt: 'Sweet Delights Bakery flyer: a chocolate-drip cake topped with strawberries beside cupcakes, with an Order Now badge.',
}

const designSchool: Work = {
  name: 'Princess Rahmah International School',
  kind: 'Graphic design',
  src: '/images/design-school.jpg',
  width: 1174,
  height: 1339,
  alt: 'Princess Rahmah International School flyer: a smiling pupil in uniform and backpack below the words Admission in Progress.',
}

const filmAzureFashion: ConceptCommercial = {
  name: 'Azure Fashion',
  kind: 'Concept commercial',
  src: '/images/film-azure-fashion.jpg',
  width: 1100,
  height: 1956,
  alt: 'Azure Fashion concept commercial still: a model seen from behind in a black gown with gold embroidery, surrounded by falling golden light.',
  blurb: 'A fashion label told through textile detail in gold and black.',
  // Paste a video URL here to show a play button on this still.
  videoUrl: '',
}

const filmAgroFarm: ConceptCommercial = {
  name: 'Agro Farm Industries',
  kind: 'Concept commercial',
  src: '/images/film-agro-farm.jpg',
  width: 1100,
  height: 1956,
  alt: 'Agro Farm Industries concept commercial still: long rows of white hens inside a bright, clean poultry house.',
  blurb: 'From farm activity to processing and industry.',
  // Paste a video URL here to show a play button on this still.
  videoUrl: '',
}

const filmAzureHotel: ConceptCommercial = {
  name: 'Azure Crown Hotel',
  kind: 'Concept commercial',
  src: '/images/film-azure-hotel.jpg',
  width: 1100,
  height: 619,
  alt: 'Azure Crown Hotel concept commercial still: white bedding beside a wide window looking out over the city in soft daylight.',
  blurb: 'Comfort and premium accommodation.',
  // Paste a video URL here to show a play button on this still.
  videoUrl: '',
}

export const designs: Work[] = [
  designFitLife,
  designBizGrow,
  designBakery,
  designSchool,
]

export const conceptCommercials: ConceptCommercial[] = [
  filmAzureFashion,
  filmAgroFarm,
  filmAzureHotel,
]

export const heroWorks: Work[] = [filmAzureFashion, filmAgroFarm, filmAzureHotel]

export const zombieFilm = {
  title: 'Zombie Apocalypse',
  kicker: 'Original AI film',
  youtubeId: 'zTnmqfvxzmc',
  poster: 'https://img.youtube.com/vi/zTnmqfvxzmc/hqdefault.jpg',
  watchUrl: 'https://youtube.com/shorts/zTnmqfvxzmc',
} as const

export const novel = {
  title: 'Nano Engine',
  author: 'Dman',
  genre: 'Fantasy novel',
  platform: 'WebNovel',
  url: 'https://www.webnovel.com/search?keywords=Nano%20Engine',
  blurb:
    'Ryan Cairo carries an incomplete, forbidden technology into a world ruled by strength, with one directive: survive, adapt, evolve.',
} as const
