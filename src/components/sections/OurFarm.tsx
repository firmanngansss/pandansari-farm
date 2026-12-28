import { photos, sections } from '../../content/site'
import { Picture } from '../ui/Picture'
import { Caption, ChapterLabel, SectionHeading } from '../ui/Typography'
import styles from './OurFarm.module.css'

export function OurFarm() {
  return (
    <section id={sections.farm} className={styles.section} aria-labelledby="farm-title" data-section data-sheet="dark">
      <Picture photo={photos.farm} sizes="(max-width: 767px) 260vw, 100vw" parallax className={styles.media} />
      <div className={styles.scrim} />
      <div className={`container ${styles.copy}`} data-steps>
        <ChapterLabel className={styles.label}>02 / OUR FARM</ChapterLabel>
        <SectionHeading id="farm-title" first="Every Great Coffee" second="Starts at the Farm." className={styles.title} />
        <p className={styles.text}>
          Good coffee starts long before harvest. It begins with the soil we nurture, the plants we tend, and the
          growing conditions we work with season after season.
        </p>
      </div>
      <div className={`container ${styles.captionWrap}`}>
        <Caption left="FIG. 02" right="THE GROWING LANDSCAPE" className={styles.caption} />
      </div>
    </section>
  )
}
