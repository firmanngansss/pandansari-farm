import { useLang } from '../../i18n/context'
import { photos, sections } from '../../content/site'
import { Button } from '../ui/Button'
import { Picture } from '../ui/Picture'
import { Caption, ChapterLabel, SectionHeading } from '../ui/Typography'
import styles from './OurStory.module.css'

export function OurStory() {
  const { t } = useLang()
  return (
    <section id={sections.story} className={styles.section} aria-labelledby="story-title" data-section data-sheet="light">
      <div className={`container ${styles.composition}`}>
        <figure className={styles.figure}>
          <Picture photo={photos.grower} sizes="(max-width: 767px) 100vw, 620px" reveal="bloom" parallax className={styles.image} />
          <figcaption>
            <Caption left={t({ id: 'GBR. 01', en: 'FIG. 01' })} right={t({ id: 'ORANG DI BALIK KOPI', en: 'THE PEOPLE BEHIND COFFEE' })} />
          </figcaption>
        </figure>
        <div className={styles.copy} data-steps>
          <ChapterLabel>{t({ id: '01 / CERITA KAMI', en: '01 / OUR STORY' })}</ChapterLabel>
          <SectionHeading id="story-title" first={t({ id: 'Kami Menanam', en: 'We Grow More' })} second={t({ id: 'Lebih dari Kopi.', en: 'Than Coffee.' })} className={styles.title} />
          <p className={styles.statement}>{t({ id: 'Dari Kebun Kami, Lewat Tangan Kami.', en: 'From Our Farm, Through Our Craft.' })}</p>
          <p className={styles.intro}>
            {t({ id: 'Setiap cangkir berawal dari sebuah perjalanan. Di Pandansari Farm, kami mengelola kopi sejak budidaya dan panen hingga pascapanen, sehingga bisa merawatnya di setiap tahap.', en: 'Every cup begins with a journey. At Pandansari Farm, we manage our coffee from cultivation and harvest through post-harvest processing. That gives us the chance to care for it at every step.' })}
          </p>
          {/* Prototipe Figma mengarahkan tautan ini ke Our Farm */}
          <Button href={`#${sections.farm}`} arrow="↗">
            {t({ id: 'Kenali Cerita Kami', en: 'Discover Our Story' })}
          </Button>
        </div>
      </div>
    </section>
  )
}
