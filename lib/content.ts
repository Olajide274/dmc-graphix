export const site = {
  name: 'DMC Graphix Studios',
  location: 'Kaduna, Nigeria',
  logo: {
    src: '/images/logo-transparent.png',
    width: 1033,
    height: 875,
  },
  whatsappNumber: '2347038396984',
  whatsappChatUrl: 'https://wa.me/2347038396984',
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

export const socials = [
  { label: 'TikTok', href: 'https://www.tiktok.com/@dmanan8' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yusuf-abdulrahman-71a259264' },
] as const

export type ContactEntry = {
  label: string
  value: string
  href?: string
  external?: boolean
}

export const contactEntries: ContactEntry[] = [
  { label: 'WhatsApp and phone', value: '07038396984', href: 'tel:+2347038396984' },
  { label: 'Second line', value: '09117474801', href: 'tel:+2349117474801' },
  {
    label: 'Email',
    value: 'Yusufabdulbello981@gmail.com',
    href: 'mailto:Yusufabdulbello981@gmail.com',
  },
  {
    label: 'TikTok',
    value: '@dmanan8',
    href: 'https://www.tiktok.com/@dmanan8',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'Yusuf Abdulrahman',
    href: 'https://www.linkedin.com/in/yusuf-abdulrahman-71a259264',
    external: true,
  },
  { label: 'Location', value: 'Kaduna, Nigeria' },
]

export type Work = {
  name: string
  kind: 'Graphic design' | 'Concept commercial'
  src: string
  width: number
  height: number
  alt: string
  /** Optional portrait crop shown below 768px, e.g. the hero's hotel still. */
  mobileSrc?: string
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
  alt: 'Azure Crown Hotel concept commercial still: crisp white bedding beside a warm lamp, beige curtains and a bright window.',
  mobileSrc: '/images/film-azure-hotel-mobile.jpg',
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
  url: 'https://wbnv.in/a/c4kHkq6',
  blurb:
    'Ryan Cairo carries an incomplete, forbidden technology into a world ruled by strength, with one directive: survive, adapt, evolve.',
  cover: {
    src: '/images/nano-engine.jpg',
    width: 721,
    height: 1084,
    alt: 'Nano Engine book cover: a silver-haired hero in glowing purple and blue cybernetic armour holds a crackling wire above a neon city, beneath the title Nano Engine.',
  },
  back: {
    src: '/images/nano-engine-back.jpg',
    width: 721,
    height: 1084,
    alt: 'Nano Engine back cover: the synopsis printed on a purple circuit-board background, ending with DMC Graphix Studios.',
  },
} as const

export const about = {
  intro:
    'DMC Graphix Studios is a creative production studio in Kaduna, Nigeria. We turn products, services and ideas into visuals people remember: design, video, AI-assisted production and storytelling. Available for projects nationwide.',
  founder: {
    src: '/images/founder.jpg',
    width: 1200,
    height: 1600,
    alt: 'Abdulmanan Bello Yusuf, founder of DMC Graphix Studios, wearing a grey and yellow patterned suit and orange shirt in front of an orange building.',
    heading: 'About the Founder',
    name: 'Abdulmanan Bello Yusuf',
    bio: 'Abdulmanan Bello Yusuf is the founder of DMC GRAPHIX STUDIOS, a creative digital brand based in Kaduna, Nigeria. He holds a BSc in Microbiology from the Federal University of Technology and Vocational Studies (FUTAFS). He specialises in graphic design, AI-powered creativity, digital advertising, video production, automation and storytelling. Through his work, he helps individuals and businesses bring ideas to life through innovative designs and engaging digital experiences.',
  },
  processHeading: 'How we work',
  process: [
    'Understand your goal and audience',
    'Set the creative direction',
    'Produce',
    'Edit and refine',
    'Deliver in the agreed formats',
  ],
} as const

export type Service = {
  name: string
  items: readonly string[]
  image: Work
}

export const services: Service[] = [
  {
    name: 'Graphic design',
    items: [
      'Logos and brand identity',
      'Print and event design',
      'Certificates',
      'Promotional graphics',
      'Business cards',
    ],
    image: designSchool,
  },
  {
    name: 'Video editing',
    items: ['Colour grading', 'Motion titles', 'Social media and advert videos'],
    image: filmAgroFarm,
  },
  {
    name: 'AI-assisted films and commercials',
    items: ['Concepts', 'Scripts', 'Voiceover', 'Brand films', 'Trailers'],
    image: filmAzureFashion,
  },
  {
    name: 'Social media content',
    items: ['Campaign assets for digital platforms'],
    image: designFitLife,
  },
]
