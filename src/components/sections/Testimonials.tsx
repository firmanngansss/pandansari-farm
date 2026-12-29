import { useLang } from '../../i18n/context'
import { sections, testimonials } from '../../content/site'
import { SectionIntro } from '../ui/SectionIntro'
import styles from './Testimonials.module.css'

export function Testimonials() {
  const { t } = useLang()
  return (
    <section id={sections.testimonials} className={styles.section} aria-labelledby="testimonials-title" data-section>
      <div className="container">
        <SectionIntro
          label={t({ id: '06 / TESTIMONI', en: '06 / TESTIMONIALS' })}
          id="testimonials-title"
          first={t({ id: 'Catatan dari', en: 'Notes From' })}
          second={t({ id: 'Secangkir Kopi.', en: 'the Cup.' })}
          text={t({ id: 'Ruang ini disiapkan untuk cerita asli pelanggan. Kartu di bawah hanya contoh tata letak, bukan ulasan.', en: 'This space is reserved for real words from real customers. The cards below are placeholders, not reviews.' })}
        />
        <ul className={styles.cards} data-stagger>
          {testimonials.map(({ customer, focus, quote }) => (
            <li key={customer} className={styles.card} data-stagger-item>
              <p className={styles.tag}>{t({ id: 'CONTOH', en: 'PLACEHOLDER' })} · {t(focus)}</p>
              <blockquote className={styles.quote}>{t(quote)}</blockquote>
              <p className={styles.name}>{t({ id: 'Pelanggan', en: 'Customer' })} {customer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
