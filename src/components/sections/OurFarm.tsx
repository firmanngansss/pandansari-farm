import { useLang } from '../../i18n/context'
import { photos, sections } from '../../content/site'
import { Picture } from '../ui/Picture'
import { Caption, ChapterLabel, SectionHeading } from '../ui/Typography'
import styles from './OurFarm.module.css'

export function OurFarm() {
  const { t } = useLang()
  return (
    <section id={sections.farm} className={styles.section} aria-labelledby="farm-title" data-section data-sheet="dark">
      <Picture photo={photos.farm} sizes="(max-width: 767px) 260vw, 100vw" parallax portrait={{ ratio: '2:3', widths: [640, 960, 1170] }} className={styles.media} />
      <div className={styles.scrim} />
      <div className={`container ${styles.copy}`} data-steps>
        <ChapterLabel className={styles.label}>{t({ id: '02 / KEBUN KAMI', en: '02 / OUR FARM' })}</ChapterLabel>
        <SectionHeading id="farm-title" first={t({ id: 'Kopi yang Baik', en: 'Every Great Coffee' })} second={t({ id: 'Berawal dari Kebun.', en: 'Starts at the Farm.' })} className={styles.title} />
        <p className={styles.text}>
          {t({ id: 'Kopi yang baik dimulai jauh sebelum panen: dari tanah yang kami rawat, tanaman yang kami jaga, dan kondisi tumbuh yang kami hadapi musim demi musim.', en: 'Good coffee starts long before harvest. It begins with the soil we nurture, the plants we tend, and the growing conditions we work with season after season.' })}
        </p>
      </div>
      <div className={`container ${styles.captionWrap}`}>
        <Caption left={t({ id: 'GBR. 02', en: 'FIG. 02' })} right={t({ id: 'LANSKAP KEBUN', en: 'THE GROWING LANDSCAPE' })} className={styles.caption} />
      </div>
    </section>
  )
}
