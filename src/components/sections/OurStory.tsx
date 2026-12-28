import { photos, sections } from '../../content/site'
import { Button } from '../ui/Button'
import { Picture } from '../ui/Picture'
import { Caption, ChapterLabel, SectionHeading } from '../ui/Typography'
import styles from './OurStory.module.css'

export function OurStory() {
  return (
    <section id={sections.story} className={styles.section} aria-labelledby="story-title" data-section data-sheet="light">
      <div className={`container ${styles.composition}`}>
        <figure className={styles.figure}>
          <Picture photo={photos.grower} sizes="(max-width: 767px) 100vw, 620px" reveal="bloom" parallax className={styles.image} />
          <figcaption>
            <Caption left="FIG. 01" right="THE PEOPLE BEHIND COFFEE" />
          </figcaption>
        </figure>
        <div className={styles.copy} data-steps>
          <ChapterLabel>01 / OUR STORY</ChapterLabel>
          <SectionHeading id="story-title" first="We Grow More" second="Than Coffee." className={styles.title} />
          <p className={styles.statement}>From Our Farm, Through Our Craft.</p>
          <p className={styles.intro}>
            Every cup begins with a journey. At Pandansari Farm, we manage our coffee from cultivation and harvest
            through post-harvest processing. That gives us the chance to care for it at every step.
          </p>
          {/* Prototipe Figma mengarahkan tautan ini ke Our Farm */}
          <Button href={`#${sections.farm}`} arrow="↗">
            Discover Our Story
          </Button>
        </div>
      </div>
    </section>
  )
}
