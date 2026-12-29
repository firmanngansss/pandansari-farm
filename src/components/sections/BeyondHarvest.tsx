import { useLang } from '../../i18n/context'
import { photos, sections, topics } from '../../content/site'
import { Picture } from '../ui/Picture'
import { Caption, ChapterLabel } from '../ui/Typography'
import styles from './Sections.module.css'

export function BeyondHarvest() {
  const { t } = useLang()
  return (
    <section id={sections.beyond} className={styles.beyond} aria-labelledby="beyond-title" data-section data-sheet="dark">
      <div className="container">
        <div className={styles.marker}>
          <ChapterLabel>{t({ id: '04 / SETELAH PANEN', en: '04 / BEYOND THE HARVEST' })}</ChapterLabel>
          <ChapterLabel className={styles.series}>{t({ id: 'CATATAN LAPANGAN', en: 'A FIELD JOURNAL' })}</ChapterLabel>
        </div>
        <div className={styles.spread}>
          <figure className={styles.study}>
            <Picture photo={photos.study} sizes="(max-width: 767px) 100vw, 680px" reveal="bloom" parallax className={styles.studyImage} />
            <figcaption>
              <Caption left={t({ id: 'GBR. 07', en: 'FIG. 07' })} right={t({ id: 'STUDI PENGOLAHAN', en: 'A STUDY IN PROCESS' })} className={styles.studyCaption} />
            </figcaption>
          </figure>
          <div className={styles.journal} data-steps>
            <h2 id="beyond-title" className={styles.beyondTitle} data-reveal="up">
              {t({ id: 'Menjelajahi Seni', en: 'Exploring the Art of' })} <em>{t({ id: 'Mengolah Kopi.', en: 'Coffee Processing.' })}</em>
            </h2>
            <p className={styles.journalText}>
              {t({ id: 'Setelah panen, kami memberi ruang untuk rasa ingin tahu. Eksperimen pengolahan, fermentasi, micro lot, dan kolaborasi memberi cara baru mempelajari kopi yang kami tanam.', en: 'Beyond harvest, we make room for curiosity. Processing experiments, fermentation, micro lots, and collaborations give us new ways to learn about the coffee we grow.' })}
            </p>
            <ul className={styles.topics}>
              {topics.map((topic, index) => (
                <li key={topic.en}>
                  <span aria-hidden="true">0{index + 1}</span>
                  {t(topic)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
