import { useLang } from '../../i18n/context'
import { externalLinks, photos, sections } from '../../content/site'
import { Button } from '../ui/Button'
import { Picture } from '../ui/Picture'
import { ChapterLabel, SectionHeading } from '../ui/Typography'
import styles from './Contact.module.css'

export function Contact() {
  const { t } = useLang()
  return (
    <section id={sections.contact} className={styles.section} aria-labelledby="contact-title" data-section>
      <Picture photo={photos.closing} sizes="(max-width: 767px) 260vw, 100vw" parallax decorative portrait={{ ratio: '2:3', widths: [640, 960, 1170] }} className={styles.media} />
      <div className={styles.scrim} />
      <div className={`container ${styles.invitation}`} data-steps>
        <ChapterLabel className={styles.label}>{t({ id: '09 / TETAP TERHUBUNG', en: '09 / KEEP IN TOUCH' })}</ChapterLabel>
        <SectionHeading id="contact-title" first={t({ id: 'Temukan Cerita', en: 'Discover the Story' })} second={t({ id: 'di Balik Setiap Biji.', en: 'Behind Every Bean.' })} className={styles.title} />
        <p className={styles.text}>{t({ id: 'Punya pertanyaan soal kopi kami atau ingin bekerja sama? Kami senang mendengarnya.', en: 'For questions about our coffee or working together, we’d love to hear from you.' })}</p>
        <div className={styles.actions}>
          <Button href={`#${sections.coffee}`} arrow="↗" variant="solid" className={styles.primary}>
            {t({ id: 'Lihat Kopi Kami', en: 'Explore Our Coffee' })}
          </Button>
          <Button href={externalLinks.getInTouch || `#${sections.visit}`} arrow="↗" variant="outline">
            {t({ id: 'Hubungi Kami', en: 'Get in Touch' })}
          </Button>
        </div>
      </div>
    </section>
  )
}
