import { useLang } from '../../i18n/context'
import { useId, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Faq } from '../../content/site'
import styles from './Accordion.module.css'

function Item({ question, answer, pending }: Faq) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <li className={styles.item} data-open={open || undefined}>
      <h3>
        <button type="button" id={`${id}-button`} className={styles.question} aria-expanded={open} aria-controls={`${id}-panel`} onClick={() => setOpen(!open)}>
          {t(question)}
          <span className={styles.sign} aria-hidden="true" />
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        className={styles.panel}
        inert={!open}
        // Tinggi halaman berubah, jadi posisi trigger dihitung ulang
        onTransitionEnd={() => ScrollTrigger.refresh()}
      >
        <div className={styles.clip}>
          <p className={styles.answer}>{t(answer)}</p>
          {pending && <p className={styles.pending}>{t({ id: 'Perlu dikonfirmasi', en: 'To be confirmed' })}: {t(pending)}</p>}
        </div>
      </div>
    </li>
  )
}

export function Accordion({ items }: { items: Faq[] }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <Item key={item.question.en} {...item} />
      ))}
    </ul>
  )
}
