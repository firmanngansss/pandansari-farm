import { useLang } from '../../i18n/context'
import { externalLinks, photos } from '../../content/site'
import { Button } from '../ui/Button'
import styles from './Footer.module.css'

const socials = [
  { label: 'Instagram', href: externalLinks.instagram },
  { label: 'Shopee', href: externalLinks.shopee },
  { label: 'WhatsApp', href: externalLinks.whatsapp },
]

const photographers = [...new Set(Object.values(photos).map((photo) => photo.credit))]

export function Footer() {
  const { t } = useLang()
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.maker}>{t({ id: 'Instagram dan WhatsApp di bawah milik pembuat konsep.', en: 'The Instagram and WhatsApp below belong to the concept maker.' })}</p>
        <div className={styles.top}>
          <p className={styles.wordmark}>
            <span>Pandansari</span>
            <span aria-label="Farm">F A R M</span>
          </p>
          <ul className={styles.socials}>
            {socials.map(({ label, href }) => (
              <li key={label}>
                <Button href={href} arrow="↗" className={styles.social}>
                  {label}
                </Button>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.bottom}>
          <div className={styles.legal}>
            <p>{t({ id: 'Konsep desain untuk Pandansari Farm', en: 'Design concept for Pandansari Farm' })}</p>
            <details className={styles.credits}>
              <summary>{t({ id: 'Kredit foto', en: 'Photo credits' })}</summary>
              <p>Unsplash: {photographers.join(', ')}.</p>
            </details>
          </div>
          <p className={styles.note}>{t({ id: 'Usulan desain, bukan website resmi. Foto hanya ilustrasi, bukan foto Pandansari Farm.', en: 'A design proposal, not the official website. Photos are illustrations, not of Pandansari Farm.' })}</p>
        </div>
      </div>
    </footer>
  )
}
