import { useLang } from '../../i18n/context'
import { useState } from 'react'
import { products, sections } from '../../content/site'
import type { Product } from '../../content/site'
import { Carousel } from '../ui/Carousel'
import { ProductCard } from '../ui/ProductCard'
import { ProductDialog } from '../ui/ProductDialog'
import { SectionIntro } from '../ui/SectionIntro'
import styles from './Sections.module.css'

export function OurCoffee() {
  const { t } = useLang()
  const [selected, setSelected] = useState<Product | null>(null)

  return (
    <section id={sections.coffee} className={styles.coffee} aria-labelledby="coffee-title" data-section data-sheet="light">
      <div className="container">
        <SectionIntro
          label={t({ id: '05 / KOPI KAMI', en: '05 / OUR COFFEE' })}
          id="coffee-title"
          first={t({ id: 'Dari Kebun Kami', en: 'From Our Farm' })}
          second={t({ id: 'ke Cangkirmu.', en: 'to Your Cup.' })}
          text={t({ id: 'Lima cara membawa hasil panen pulang. Ini koleksi konsep: nama, lot, dan ukuran menunggu konfirmasi kebun.', en: 'Five ways to carry the harvest home. This is a concept collection: names, lots and sizes will be confirmed by the farm.' })}
        />
        <Carousel label={t({ id: 'Koleksi kopi', en: 'Coffee collection' })} blocked={selected !== null}>
          {products.map((product, i) => (
            <ProductCard key={product.name} product={product} number={`0${i + 1}`} onView={() => setSelected(product)} />
          ))}
        </Carousel>
      </div>
      <ProductDialog product={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
