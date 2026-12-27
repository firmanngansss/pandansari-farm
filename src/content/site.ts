/** Semua teks, tautan, dan foto. Ubah di sini tanpa menyentuh komponen. */

export type Photo = {
  /** ID foto di images.unsplash.com */
  id: string
  alt: string
  credit: string
  /** object-position untuk mengatur titik fokus saat dipotong */
  focus?: string
}

export const photos = {
  hero: { id: 'photo-1762686852371-763b689910b2', alt: 'Barisan tanaman kopi di lereng dengan latar pegunungan', credit: 'PROJETO CAFÉ GATO-MOURISCO' },
  grower: { id: 'photo-1597816760638-406d7271105c', alt: 'Petani perempuan di antara tanaman kopi', credit: 'Delightin Dee' },
  farm: { id: 'photo-1762004456291-016c26cc59c9', alt: 'Tanaman kopi berbunga di lereng bukit', credit: 'PROJETO CAFÉ GATO-MOURISCO' },
  harvest: { id: 'photo-1762277142890-24902d58e8f0', alt: 'Tangan memetik buah kopi merah', credit: 'LIVESTART STIVEN' },
  processing: { id: 'photo-1786431851952-8526c4bf7ca7', alt: 'Buah kopi direndam dalam bak air', credit: 'Faris Ristiansyah' },
  drying: { id: 'photo-1741012253890-a62490e7ea3e', alt: 'Kopi dijemur di bawah matahari', credit: 'Michael Starkie' },
  sorting: { id: 'photo-1493925410384-84f842e616fb', alt: 'Tangan memegang biji kopi kering', credit: 'Pablo Merchán Montes' },
  study: { id: 'photo-1762968117175-f8cba2161fd0', alt: 'Tumpukan buah kopi merah dan hijau', credit: 'Achyut' },
  pack1: { id: 'photo-1790861286814-0fcb8ed0a4c9', alt: 'Contoh kemasan kopi kertas cokelat', credit: 'Vitalii Abakumov' },
  pack2: { id: 'photo-1706881812145-61f38a1d431c', alt: 'Contoh kemasan kopi', credit: 'Mockup Free' },
  pack3: { id: 'photo-1706881811931-12e3692a20b2', alt: 'Contoh kemasan kopi', credit: 'Mockup Free' },
  pack4: { id: 'photo-1780586585172-dcdead6332c4', alt: 'Contoh kemasan kopi pouch hijau di tangan', credit: 'Vitalii Abakumov' },
  pack5: { id: 'photo-1712402832925-d41c446883d3', alt: 'Contoh kemasan kopi dengan secangkir kopi', credit: 'Point Normal' },
  closing: { id: 'photo-1633437805600-2c58bf56663c', alt: 'Lembah hijau dikelilingi pegunungan', credit: 'Dhan Sugui' },
} satisfies Record<string, Photo>

export const sections = {
  home: 'home',
  story: 'our-story',
  farm: 'our-farm',
  process: 'our-process',
  beyond: 'beyond-the-harvest',
  coffee: 'our-coffee',
  testimonials: 'testimonials',
  faq: 'faq',
  visit: 'visit-us',
  contact: 'contact',
} as const

export type NavLink = { id: string; label: string }
export type NavItem = NavLink & { children?: NavLink[] }

/** Desktop: tiga section cerita digabung dalam satu grup. */
export const navItems: NavItem[] = [
  { id: sections.home, label: 'Home' },
  {
    id: sections.story,
    label: 'Our Story',
    children: [
      { id: sections.story, label: 'Our Story' },
      { id: sections.farm, label: 'Our Farm' },
      { id: sections.process, label: 'Our Process' },
    ],
  },
  { id: sections.coffee, label: 'Our Coffee' },
  { id: sections.testimonials, label: 'Testimonials' },
  { id: sections.faq, label: 'FAQ' },
  { id: sections.visit, label: 'Visit Us' },
]

/** Menu mobile: semua tujuan dalam satu daftar. */
export const navLinks: NavLink[] = navItems
  .flatMap((item) => item.children ?? [item])
  .map((link) => (link.id === sections.visit ? { ...link, label: 'Visit Us / Contact' } : link))

/** Isi dengan URL asli. Tautan kosong ditampilkan nonaktif. */
export const externalLinks = {
  instagram: '',
  shopee: '',
  whatsapp: '',
  getInTouch: '',
}

export const stages = [
  { number: '01', label: 'HARVESTING', title: 'Picked at ripeness.', text: 'We harvest ripe cherries with care. The choices made at picking shape everything that follows.', photo: photos.harvest },
  { number: '02', label: 'PROCESSING', title: 'The character takes shape.', text: 'After harvest, we prepare the cherries for drying. Fermentation is one part of post-harvest processing we can explore to shape the coffee’s character.', photo: photos.processing },
  { number: '03', label: 'DRYING', title: 'Dried with care.', text: 'We monitor the coffee as it dries, paying attention to the conditions that help it dry evenly.', photo: photos.drying },
  { number: '04', label: 'QUALITY SELECTION', title: 'A final look at every lot.', text: 'We sort and inspect the dried coffee before it moves on, making sure each lot meets our quality standards.', photo: photos.sorting },
]

export const topics = ['Fermentation', 'Micro lots', 'Collaborations']

export type Product = {
  name: string
  tagline: string
  description: string
  variety: string
  weight: string
  photo: Photo
  url: string
}

/** DATA KONSEP — semua nama, varian, dan ukuran harus dikonfirmasi owner. */
export const products: Product[] = [
  {
    name: 'Morning Slope',
    tagline: 'A bright start, rooted in the highlands.',
    description: 'Imagined as the everyday introduction to the farm: a clean, gently lively cup for slow mornings and first pours.',
    variety: 'Arabica · Full washed · Whole bean',
    weight: '250 g',
    photo: photos.pack1,
    url: externalLinks.shopee,
  },
  {
    name: 'Honey Hour',
    tagline: 'Sweetness given time to settle.',
    description: 'A concept for the afternoon cup, built around honey processing and the patience it asks for, with a rounder, softer character in mind.',
    variety: 'Arabica · Honey process · Whole bean',
    weight: '200 g',
    photo: photos.pack2,
    url: externalLinks.shopee,
  },
  {
    name: 'Slow Sun',
    tagline: 'Dried whole, with nothing rushed.',
    description: 'A proposed natural-process lot, where the cherry dries around the bean and drying care shapes a fuller, fruit-leaning profile.',
    variety: 'Arabica · Natural process · Whole bean',
    weight: '200 g',
    photo: photos.pack3,
    url: externalLinks.shopee,
  },
  {
    name: 'Field Pour',
    tagline: 'The farm, one cup at a time.',
    description: 'Single-serve drip bags intended for desks, journeys and gifts: the ritual of pour-over with nothing but hot water.',
    variety: 'Arabica · Drip bags',
    weight: '10 × 10 g',
    photo: photos.pack4,
    url: externalLinks.shopee,
  },
  {
    name: 'House Gathering',
    tagline: 'Made for the table everyone shares.',
    description: 'A concept blend for tubruk and larger brews, meant to be generous, steady and at home with milk or a little palm sugar.',
    variety: 'Arabica–Robusta blend · Ground',
    weight: '500 g',
    photo: photos.pack5,
    url: externalLinks.shopee,
  },
]

/** Placeholder tata letak, BUKAN ulasan pelanggan. Ganti dengan ulasan asli berizin. */
export const testimonials = [
  { customer: 'Customer 01', focus: 'AROMA', quote: '[A customer’s own words about the aroma and first impression.]' },
  { customer: 'Customer 02', focus: 'ACIDITY & FLAVOUR', quote: '[A customer’s own words about flavour, brightness and aftertaste.]' },
  { customer: 'Customer 03', focus: 'BODY & BALANCE', quote: '[A customer’s own words about body, balance and how they brew it.]' },
]

export type Faq = { question: string; answer: string; pending?: string }

export const faqs: Faq[] = [
  {
    question: 'Where does Pandansari Farm source its coffee?',
    answer: 'We manage our coffee from cultivation and harvest through post-harvest processing. Pandansari is a village in Paguyangan, Brebes, Central Java.',
    pending: 'Growing area, altitude and varieties.',
  },
  {
    question: 'What coffee products are available?',
    answer: 'The five coffees shown on this page are a concept line-up. The confirmed range, sizes and prices have not been published yet.',
    pending: 'Product list, sizes and prices.',
  },
  {
    question: 'How is the coffee processed?',
    answer: 'Ripe cherries are harvested with care, prepared for drying, monitored as they dry, then sorted and inspected. Fermentation is one part of post-harvest processing we can explore.',
  },
  {
    question: 'Can customers purchase Pandansari Farm coffee online?',
    answer: 'An official online store link has not been published on this website yet.',
    pending: 'Shopee, WhatsApp or other order channels.',
  },
  {
    question: 'Does Pandansari Farm offer business partnerships?',
    answer: 'We welcome questions about working together.',
    pending: 'Partnership types, minimum order and contact person.',
  },
]

/** Titik referensi DESA Pandansari (Wikidata Q13095694), bukan lokasi kebun. */
export const location = {
  address: ['Desa Pandansari, Kecamatan Paguyangan', 'Kabupaten Brebes, Jawa Tengah', 'Indonesia'],
  lat: -7.27167,
  lon: 109.12361,
}
