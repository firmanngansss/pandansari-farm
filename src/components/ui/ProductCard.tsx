import type { products } from '../../content/site'
import { Button } from './Button'
import { Picture } from './Picture'
import styles from './ProductCard.module.css'

type Props = (typeof products)[number]

export function ProductCard({ number, status, name, origin, process, note, url, photo }: Props) {
  return (
    <li className={styles.card} data-stagger-item>
      <Picture photo={photo} sizes="(max-width: 767px) 100vw, 410px" className={styles.image} />
      <p className={styles.status}>
        {number} / {status}
      </p>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.meta}>
        Origin: {origin}
        <br />
        Process: {process}
      </p>
      <p className={styles.note}>{note}</p>
      <Button href={url} arrow="↗" className={styles.link}>
        Explore on Shopee
      </Button>
    </li>
  )
}
