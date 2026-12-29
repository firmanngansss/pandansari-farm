import type { Text } from '../i18n/context'

/** Semua teks, tautan, dan foto. Ubah di sini tanpa menyentuh komponen. */

export type Photo = {
  /** ID foto di images.unsplash.com */
  id: string
  alt: Text
  credit: string
  /** object-position untuk mengatur titik fokus saat dipotong */
  focus?: string
}

export const photos = {
  hero: { id: 'photo-1762686852371-763b689910b2', alt: { id: 'Barisan tanaman kopi di lereng dengan latar pegunungan', en: 'Rows of coffee plants on a slope with mountains behind' }, credit: 'PROJETO CAFÉ GATO-MOURISCO' },
  grower: { id: 'photo-1597816760638-406d7271105c', alt: { id: 'Petani perempuan di antara tanaman kopi', en: 'A woman farmer among coffee plants' }, credit: 'Delightin Dee' },
  farm: { id: 'photo-1762004456291-016c26cc59c9', alt: { id: 'Tanaman kopi berbunga di lereng bukit', en: 'Flowering coffee plants on a hillside' }, credit: 'PROJETO CAFÉ GATO-MOURISCO' },
  harvest: { id: 'photo-1762277142890-24902d58e8f0', alt: { id: 'Tangan memetik buah kopi merah', en: 'Hands picking red coffee cherries' }, credit: 'LIVESTART STIVEN' },
  processing: { id: 'photo-1786431851952-8526c4bf7ca7', alt: { id: 'Buah kopi direndam dalam bak air', en: 'Coffee cherries soaking in a water tank' }, credit: 'Faris Ristiansyah' },
  drying: { id: 'photo-1741012253890-a62490e7ea3e', alt: { id: 'Kopi dijemur di bawah matahari', en: 'Coffee drying under the sun' }, credit: 'Michael Starkie' },
  sorting: { id: 'photo-1493925410384-84f842e616fb', alt: { id: 'Tangan memegang biji kopi kering', en: 'Hands holding dried coffee beans' }, credit: 'Pablo Merchán Montes' },
  study: { id: 'photo-1762968117175-f8cba2161fd0', alt: { id: 'Tumpukan buah kopi merah dan hijau', en: 'A heap of red and green coffee cherries' }, credit: 'Achyut' },
  pack1: { id: 'photo-1790861286814-0fcb8ed0a4c9', alt: { id: 'Contoh kemasan kopi kertas cokelat', en: 'Sample brown paper coffee packaging' }, credit: 'Vitalii Abakumov' },
  pack2: { id: 'photo-1706881812145-61f38a1d431c', alt: { id: 'Contoh kemasan kopi', en: 'Sample coffee packaging' }, credit: 'Mockup Free' },
  pack3: { id: 'photo-1706881811931-12e3692a20b2', alt: { id: 'Contoh kemasan kopi', en: 'Sample coffee packaging' }, credit: 'Mockup Free' },
  pack4: { id: 'photo-1780586585172-dcdead6332c4', alt: { id: 'Contoh kemasan kopi pouch hijau di tangan', en: 'Sample green coffee pouch held in a hand' }, credit: 'Vitalii Abakumov' },
  pack5: { id: 'photo-1712402832925-d41c446883d3', alt: { id: 'Contoh kemasan kopi dengan secangkir kopi', en: 'Sample coffee packaging with a cup of coffee' }, credit: 'Point Normal' },
  closing: { id: 'photo-1633437805600-2c58bf56663c', alt: { id: 'Lembah hijau dikelilingi pegunungan', en: 'A green valley surrounded by mountains' }, credit: 'Dhan Sugui' },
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

export type NavLink = { id: string; label: Text }
export type NavItem = NavLink & { children?: NavLink[] }

const storyLabel: Text = { id: 'Cerita Kami', en: 'Our Story' }

/** Desktop: tiga section cerita digabung dalam satu grup. */
export const navItems: NavItem[] = [
  { id: sections.home, label: { id: 'Beranda', en: 'Home' } },
  {
    id: sections.story,
    label: storyLabel,
    children: [
      { id: sections.story, label: storyLabel },
      { id: sections.farm, label: { id: 'Kebun Kami', en: 'Our Farm' } },
      { id: sections.process, label: { id: 'Proses Kami', en: 'Our Process' } },
    ],
  },
  { id: sections.coffee, label: { id: 'Kopi Kami', en: 'Our Coffee' } },
  { id: sections.testimonials, label: { id: 'Testimoni', en: 'Testimonials' } },
  { id: sections.faq, label: { id: 'FAQ', en: 'FAQ' } },
  { id: sections.visit, label: { id: 'Kunjungi', en: 'Visit Us' } },
]

/** Menu mobile: semua tujuan dalam satu daftar. */
export const navLinks: NavLink[] = navItems
  .flatMap((item) => item.children ?? [item])
  .map((link) => (link.id === sections.visit ? { ...link, label: { id: 'Kunjungi / Kontak', en: 'Visit Us / Contact' } } : link))

/**
 * Kontak PEMBUAT KONSEP, bukan kontak Pandansari Farm.
 * Bila owner setuju, ganti dengan nomor dan akun resmi kebun.
 */
export const whatsappNumber = '6287734799346'
const instagramHandle = 'firmanhan_'

export const orderLink = (message: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

/** Isi dengan URL asli. Tautan kosong ditampilkan nonaktif. */
export const externalLinks = {
  instagram: `https://www.instagram.com/${instagramHandle}/`,
  shopee: '',
  whatsapp: orderLink('Halo, saya melihat konsep website Pandansari Farm.'),
  getInTouch: orderLink('Halo, saya ingin bertanya soal konsep website Pandansari Farm.'),
}

export const stages = [
  {
    number: '01',
    label: { id: 'PANEN', en: 'HARVESTING' },
    title: { id: 'Dipetik saat matang.', en: 'Picked at ripeness.' },
    text: { id: 'Kami memanen buah kopi matang dengan teliti. Pilihan saat memetik menentukan semua tahap berikutnya.', en: 'We harvest ripe cherries with care. The choices made at picking shape everything that follows.' },
    photo: photos.harvest,
  },
  {
    number: '02',
    label: { id: 'PENGOLAHAN', en: 'PROCESSING' },
    title: { id: 'Karakter mulai terbentuk.', en: 'The character takes shape.' },
    text: { id: 'Setelah panen, buah kopi kami siapkan untuk dijemur. Fermentasi adalah salah satu bagian pascapanen yang bisa kami jelajahi untuk membentuk karakter kopi.', en: 'After harvest, we prepare the cherries for drying. Fermentation is one part of post-harvest processing we can explore to shape the coffee’s character.' },
    photo: photos.processing,
  },
  {
    number: '03',
    label: { id: 'PENJEMURAN', en: 'DRYING' },
    title: { id: 'Dikeringkan dengan cermat.', en: 'Dried with care.' },
    text: { id: 'Kami memantau kopi selama dikeringkan dan memperhatikan kondisi yang membantunya kering merata.', en: 'We monitor the coffee as it dries, paying attention to the conditions that help it dry evenly.' },
    photo: photos.drying,
  },
  {
    number: '04',
    label: { id: 'SORTASI MUTU', en: 'QUALITY SELECTION' },
    title: { id: 'Pemeriksaan akhir tiap lot.', en: 'A final look at every lot.' },
    text: { id: 'Kopi kering kami sortir dan periksa sebelum dilanjutkan, agar setiap lot memenuhi standar mutu kami.', en: 'We sort and inspect the dried coffee before it moves on, making sure each lot meets our quality standards.' },
    photo: photos.sorting,
  },
]

export const topics: Text[] = [
  { id: 'Fermentasi', en: 'Fermentation' },
  { id: 'Micro lot', en: 'Micro lots' },
  { id: 'Kolaborasi', en: 'Collaborations' },
]

export type Product = {
  name: string
  tagline: Text
  description: Text
  variety: Text
  weight: Text
  photo: Photo
  url: string
}

/** DATA KONSEP — semua nama, varian, dan ukuran harus dikonfirmasi owner. */
export const products: Product[] = [
  {
    name: 'Morning Slope',
    tagline: { id: 'Awal yang cerah dari dataran tinggi.', en: 'A bright start, rooted in the highlands.' },
    description: { id: 'Dibayangkan sebagai perkenalan sehari-hari dengan kebun: seduhan bersih dan ringan untuk pagi yang santai.', en: 'Imagined as the everyday introduction to the farm: a clean, gently lively cup for slow mornings and first pours.' },
    variety: { id: 'Arabika · Full wash · Biji utuh', en: 'Arabica · Full washed · Whole bean' },
    weight: { id: '250 g', en: '250 g' },
    photo: photos.pack1,
    url: externalLinks.shopee,
  },
  {
    name: 'Honey Hour',
    tagline: { id: 'Manis yang diberi waktu.', en: 'Sweetness given time to settle.' },
    description: { id: 'Konsep untuk seduhan sore dari proses honey yang butuh kesabaran, dengan karakter yang lebih bulat dan lembut.', en: 'A concept for the afternoon cup, built around honey processing and the patience it asks for, with a rounder, softer character in mind.' },
    variety: { id: 'Arabika · Proses honey · Biji utuh', en: 'Arabica · Honey process · Whole bean' },
    weight: { id: '200 g', en: '200 g' },
    photo: photos.pack2,
    url: externalLinks.shopee,
  },
  {
    name: 'Slow Sun',
    tagline: { id: 'Dijemur utuh, tanpa terburu-buru.', en: 'Dried whole, with nothing rushed.' },
    description: { id: 'Usulan lot proses natural: buah dikeringkan bersama bijinya, dan perawatan saat penjemuran membentuk rasa yang lebih penuh dan cenderung buah.', en: 'A proposed natural-process lot, where the cherry dries around the bean and drying care shapes a fuller, fruit-leaning profile.' },
    variety: { id: 'Arabika · Proses natural · Biji utuh', en: 'Arabica · Natural process · Whole bean' },
    weight: { id: '200 g', en: '200 g' },
    photo: photos.pack3,
    url: externalLinks.shopee,
  },
  {
    name: 'Field Pour',
    tagline: { id: 'Rasa kebun, satu cangkir sekali seduh.', en: 'The farm, one cup at a time.' },
    description: { id: 'Kopi drip sekali seduh untuk meja kerja, perjalanan, dan hadiah: cukup tambahkan air panas.', en: 'Single-serve drip bags intended for desks, journeys and gifts: the ritual of pour-over with nothing but hot water.' },
    variety: { id: 'Arabika · Drip bag', en: 'Arabica · Drip bags' },
    weight: { id: '10 × 10 g', en: '10 × 10 g' },
    photo: photos.pack4,
    url: externalLinks.shopee,
  },
  {
    name: 'House Gathering',
    tagline: { id: 'Untuk meja yang dinikmati bersama.', en: 'Made for the table everyone shares.' },
    description: { id: 'Konsep blend untuk tubruk dan seduhan banyak: mantap, stabil, dan cocok dengan susu atau sedikit gula aren.', en: 'A concept blend for tubruk and larger brews, meant to be generous, steady and at home with milk or a little palm sugar.' },
    variety: { id: 'Blend Arabika–Robusta · Bubuk', en: 'Arabica–Robusta blend · Ground' },
    weight: { id: '500 g', en: '500 g' },
    photo: photos.pack5,
    url: externalLinks.shopee,
  },
]

/** Placeholder tata letak, BUKAN ulasan pelanggan. Ganti dengan ulasan asli berizin. */
export const testimonials = [
  {
    customer: '01',
    focus: { id: 'AROMA', en: 'AROMA' },
    quote: { id: '[Kata-kata pelanggan sendiri tentang aroma dan kesan pertamanya.]', en: '[A customer’s own words about the aroma and first impression.]' },
  },
  {
    customer: '02',
    focus: { id: 'KEASAMAN & RASA', en: 'ACIDITY & FLAVOUR' },
    quote: { id: '[Kata-kata pelanggan sendiri tentang rasa, kesegaran, dan aftertaste.]', en: '[A customer’s own words about flavour, brightness and aftertaste.]' },
  },
  {
    customer: '03',
    focus: { id: 'BODY & KESEIMBANGAN', en: 'BODY & BALANCE' },
    quote: { id: '[Kata-kata pelanggan sendiri tentang body, keseimbangan, dan cara menyeduhnya.]', en: '[A customer’s own words about body, balance and how they brew it.]' },
  },
]

export type Faq = { question: Text; answer: Text; pending?: Text }

export const faqs: Faq[] = [
  {
    question: { id: 'Dari mana kopi Pandansari Farm berasal?', en: 'Where does Pandansari Farm source its coffee?' },
    answer: { id: 'Kami mengelola kopi sejak budidaya dan panen hingga pengolahan pascapanen. Pandansari adalah desa di Kecamatan Paguyangan, Brebes, Jawa Tengah.', en: 'We manage our coffee from cultivation and harvest through post-harvest processing. Pandansari is a village in Paguyangan, Brebes, Central Java.' },
    pending: { id: 'Luas area tanam, ketinggian, dan varietas.', en: 'Growing area, altitude and varieties.' },
  },
  {
    question: { id: 'Produk kopi apa saja yang tersedia?', en: 'What coffee products are available?' },
    answer: { id: 'Lima kopi di halaman ini adalah konsep. Daftar produk, ukuran, dan harga yang pasti belum diumumkan.', en: 'The five coffees shown on this page are a concept line-up. The confirmed range, sizes and prices have not been published yet.' },
    pending: { id: 'Daftar produk, ukuran, dan harga.', en: 'Product list, sizes and prices.' },
  },
  {
    question: { id: 'Bagaimana kopinya diolah?', en: 'How is the coffee processed?' },
    answer: { id: 'Buah matang dipanen dengan teliti, disiapkan untuk dijemur, dipantau selama pengeringan, lalu disortir dan diperiksa. Fermentasi adalah salah satu bagian pascapanen yang bisa kami jelajahi.', en: 'Ripe cherries are harvested with care, prepared for drying, monitored as they dry, then sorted and inspected. Fermentation is one part of post-harvest processing we can explore.' },
  },
  {
    question: { id: 'Apakah kopinya bisa dibeli secara online?', en: 'Can customers purchase Pandansari Farm coffee online?' },
    answer: { id: 'Tautan toko online resmi belum dicantumkan di website ini.', en: 'An official online store link has not been published on this website yet.' },
    pending: { id: 'Shopee, WhatsApp, atau jalur pemesanan lain.', en: 'Shopee, WhatsApp or other order channels.' },
  },
  {
    question: { id: 'Apakah menerima kerja sama usaha?', en: 'Does Pandansari Farm offer business partnerships?' },
    answer: { id: 'Kami terbuka untuk pertanyaan seputar kerja sama.', en: 'We welcome questions about working together.' },
    pending: { id: 'Jenis kemitraan, minimum order, dan narahubung.', en: 'Partnership types, minimum order and contact person.' },
  },
]

/** Titik referensi DESA Pandansari (Wikidata Q13095694), bukan lokasi kebun. */
export const location = {
  address: ['Desa Pandansari, Kecamatan Paguyangan', 'Kabupaten Brebes, Jawa Tengah', 'Indonesia'],
  lat: -7.27167,
  lon: 109.12361,
}
