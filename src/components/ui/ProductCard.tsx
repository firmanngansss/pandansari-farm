import { useLang } from '../../i18n/context'
import { orderLink } from '../../content/site'
import { orderMessage } from '../../content/order'
import type { Product } from '../../content/site'
import { Picture } from './Picture'
import styles from './ProductCard.module.css'

type Props = { product: Product; number: string; onView: () => void }

export function ProductCard({ product, number, onView }: Props) {
  const { t } = useLang()
  return (
    <article className={styles.card}>
      <Picture photo={product.photo} sizes="(max-width: 767px) 84vw, 410px" className={styles.image} />
      <p className={styles.status}>{number} / {t({ id: 'KONSEP — BELUM DIKONFIRMASI', en: 'CONCEPT — TO BE CONFIRMED' })}</p>
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.tagline}>{t(product.tagline)}</p>
      <p className={styles.meta}>
        {t(product.variety)}
        <br />
        {t(product.weight)}
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.link} onClick={onView} aria-haspopup="dialog">
          {t({ id: 'Lihat detail', en: 'View details' })} <span className="sr-only">{product.name}</span>
          <span aria-hidden="true">↗</span>
        </button>
        <a className={styles.order} href={orderLink(t(orderMessage(product)))} target="_blank" rel="noreferrer">
          {t({ id: 'Pesan', en: 'Order' })} WhatsApp <span className="sr-only">{product.name}</span>
        </a>
      </div>
    </article>
  )
}
