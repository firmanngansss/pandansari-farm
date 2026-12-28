import { externalLinks, photos, sections } from '../../content/site'
import { Button } from '../ui/Button'
import { Picture } from '../ui/Picture'
import { ChapterLabel, SectionHeading } from '../ui/Typography'
import styles from './Contact.module.css'

export function Contact() {
  return (
    <section id={sections.contact} className={styles.section} aria-labelledby="contact-title" data-section>
      <Picture photo={photos.closing} sizes="(max-width: 767px) 260vw, 100vw" parallax decorative className={styles.media} />
      <div className={styles.scrim} />
      <div className={`container ${styles.invitation}`} data-steps>
        <ChapterLabel className={styles.label}>09 / KEEP IN TOUCH</ChapterLabel>
        <SectionHeading id="contact-title" first="Discover the Story" second="Behind Every Bean." className={styles.title} />
        <p className={styles.text}>For questions about our coffee or working together, we’d love to hear from you.</p>
        <div className={styles.actions}>
          <Button href={`#${sections.coffee}`} arrow="↗" variant="solid" className={styles.primary}>
            Explore Our Coffee
          </Button>
          <Button href={externalLinks.getInTouch || `#${sections.visit}`} arrow="↗" variant="outline">
            Get in Touch
          </Button>
        </div>
      </div>
    </section>
  )
}
