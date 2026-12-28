import { faqs, sections } from '../../content/site'
import { Accordion } from '../ui/Accordion'
import { ChapterLabel, SectionHeading } from '../ui/Typography'
import styles from './FaqSection.module.css'

export function FaqSection() {
  return (
    <section id={sections.faq} className={styles.section} aria-labelledby="faq-title" data-section>
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro} data-steps>
          <ChapterLabel>07 / FAQ</ChapterLabel>
          <SectionHeading id="faq-title" first="Questions," second="Answered." className={styles.title} />
        </div>
        <div data-reveal="up">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  )
}
