import type { Product } from '../../content/site'
import { Picture } from './Picture'
import styles from './ProductCard.module.css'

type Props = { product: Product; number: string; onView: () => void }

export function ProductCard({ product, number, onView }: Props) {
  return (
    <article className={styles.card}>
      <Picture photo={product.photo} sizes="(max-width: 767px) 84vw, 410px" className={styles.image} />
      <p className={styles.status}>{number} / CONCEPT — TO BE CONFIRMED</p>
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.tagline}>{product.tagline}</p>
      <p className={styles.meta}>
        {product.variety}
        <br />
        {product.weight}
      </p>
      <button type="button" className={styles.link} onClick={onView} aria-haspopup="dialog">
        View details <span className="sr-only">of {product.name}</span>
        <span aria-hidden="true">↗</span>
      </button>
    </article>
  )
}
