import { photos, sections, topics } from '../../content/site'
import { Picture } from '../ui/Picture'
import { Caption, ChapterLabel } from '../ui/Typography'
import styles from './Sections.module.css'

export function BeyondHarvest() {
  return (
    <section id={sections.beyond} className={styles.beyond} aria-labelledby="beyond-title" data-section data-sheet="dark">
      <div className="container">
        <div className={styles.marker}>
          <ChapterLabel>04 / BEYOND THE HARVEST</ChapterLabel>
          <ChapterLabel className={styles.series}>A FIELD JOURNAL</ChapterLabel>
        </div>
        <div className={styles.spread}>
          <figure className={styles.study}>
            <Picture photo={photos.study} sizes="(max-width: 767px) 100vw, 680px" reveal="bloom" parallax className={styles.studyImage} />
            <figcaption>
              <Caption left="FIG. 07" right="A STUDY IN PROCESS" className={styles.studyCaption} />
            </figcaption>
          </figure>
          <div className={styles.journal} data-steps>
            <h2 id="beyond-title" className={styles.beyondTitle} data-reveal="up">
              Exploring the Art of <em>Coffee Processing.</em>
            </h2>
            <p className={styles.journalText}>
              Beyond harvest, we make room for curiosity. Processing experiments, fermentation, micro lots, and
              collaborations give us new ways to learn about the coffee we grow.
            </p>
            <ul className={styles.topics}>
              {topics.map((topic, index) => (
                <li key={topic}>
                  <span aria-hidden="true">0{index + 1}</span>
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
