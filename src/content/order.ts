import type { Text } from '../i18n/context'
import type { Product } from './site'

/** Pesan uji coba: selama masih konsep, pesanan masuk ke pembuat konsep. */
export const orderMessage = ({ name, weight }: Product): Text => ({
  id: `Halo, saya mencoba tombol pesan di konsep website Pandansari Farm: ${name} (${weight.id}).`,
  en: `Hello, I am trying the order button on the Pandansari Farm website concept: ${name} (${weight.en}).`,
})
