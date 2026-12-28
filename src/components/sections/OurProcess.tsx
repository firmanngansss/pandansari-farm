import { sections, stages } from '../../content/site'
import { ProcessStage } from '../ui/ProcessStage'
import { ChapterLabel, SectionHeading } from '../ui/Typography'
import styles from './Sections.module.css'

export function OurProcess() {
  return (
    <section id={sections.process} className={styles.process} aria-labelledby="process-title" data-section data-sheet="light">
      <div className="container">
        <div className={styles.chapter}>
          <div className={styles.chapterTitle}>
            <ChapterLabel>03 / OUR PROCESS</ChapterLabel>
            <SectionHeading id="process-title" first="Every Step Shapes" second="the Character." className={styles.processTitle} />
          </div>
          <p className={styles.chapterText}>From ripe cherry to carefully selected bean, each decision leaves its mark on the coffee.</p>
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
