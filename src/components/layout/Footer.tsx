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
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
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
            <p>© Pandansari Farm. All rights reserved.</p>
            <details className={styles.credits}>
              <summary>Photo credits</summary>
              <p>Unsplash: {photographers.join(', ')}.</p>
            </details>
          </div>
          <p className={styles.note}>Concept imagery only. Not photographs of Pandansari Farm.</p>
        </div>
      </div>
    </footer>
  )
}
