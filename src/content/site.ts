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
  closing: { id: 'photo-1633437805600-2c58bf56663c', alt: 'Lembah hijau dikelilingi pegunungan', credit: 'Dhan Sugui' },
} satisfies Record<string, Photo>

export const sections = {
  home: 'home',
  story: 'our-story',
  farm: 'our-farm',
  process: 'our-process',
  beyond: 'beyond-the-harvest',
  coffee: 'our-coffee',
  contact: 'contact',
} as const

export const navLinks = [
  { id: sections.home, label: 'Home' },
  { id: sections.story, label: 'Our Story' },
  { id: sections.process, label: 'Our Process' },
  { id: sections.coffee, label: 'Our Coffee' },
  { id: sections.contact, label: 'Contact' },
]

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

export const products = [photos.pack1, photos.pack2, photos.pack3].map((photo, index) => ({
  number: `0${index + 1}`,
  status: 'PRODUCT PLACEHOLDER',
  name: '[Product name]',
  origin: '[To be supplied]',
  process: '[To be supplied]',
  note: 'Verified lot details will appear here.',
  url: externalLinks.shopee,
  photo,
}))
