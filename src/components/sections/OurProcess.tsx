import { useLang } from '../../i18n/context'
import { sections, stages } from '../../content/site'
import { ProcessStage } from '../ui/ProcessStage'
import { ChapterLabel, SectionHeading } from '../ui/Typography'
import styles from './Sections.module.css'

export function OurProcess() {
  const { t } = useLang()
  return (
    <section id={sections.process} className={styles.process} aria-labelledby="process-title" data-section data-sheet="light">
      <div className="container">
        <div className={styles.chapter}>
          <div className={styles.chapterTitle}>
            <ChapterLabel>{t({ id: '03 / PROSES KAMI', en: '03 / OUR PROCESS' })}</ChapterLabel>
            <SectionHeading id="process-title" first={t({ id: 'Setiap Langkah', en: 'Every Step Shapes' })} second={t({ id: 'Membentuk Karakter.', en: 'the Character.' })} className={styles.processTitle} />
          </div>
          <p className={styles.chapterText}>{t({ id: 'Dari buah matang hingga biji pilihan, setiap keputusan meninggalkan jejak pada kopinya.', en: 'From ripe cherry to carefully selected bean, each decision leaves its mark on the coffee.' })}</p>
        </div>
        <ol className={styles.stages}>
          {stages.map((stage, index) => (
            <ProcessStage key={stage.number} {...stage} reversed={index % 2 === 1} />
          ))}
        </ol>
      </div>
    </section>
  )
}
