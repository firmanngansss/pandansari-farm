import type { stages } from '../../content/site'
import { Picture } from './Picture'
import styles from './ProcessStage.module.css'

type Props = (typeof stages)[number] & { reversed: boolean }

export function ProcessStage({ number, label, title, text, photo, reversed }: Props) {
  return (
    <li className={`${styles.stage} ${reversed ? styles.reversed : ''}`}>
      <Picture photo={photo} sizes="(max-width: 767px) 100vw, 740px" reveal="bloom" parallax className={styles.image} />
      <div className={styles.notes} data-steps>
        <p className={styles.marker}>
          <span className={styles.number}>{number}</span>
          <span className={styles.name}>{label}</span>
        </p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.text}>{text}</p>
      </div>
    </li>
  )
}
