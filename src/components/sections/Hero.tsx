import { useLang } from '../../i18n/context'
import { photos, sections } from '../../content/site'
import { Button } from '../ui/Button'
import { Picture } from '../ui/Picture'
import styles from './Hero.module.css'

export function Hero() {
  const { t } = useLang()
  return (
    <section id={sections.home} className={styles.hero} data-section data-hero>
      <div className={styles.media} data-hero-media>
        {/* Ganti dengan <video> saat film tersedia */}
        <Picture photo={photos.hero} sizes="(max-width: 767px) 220vw, 100vw" priority portrait={{ ratio: '1:2', widths: [480, 800, 1000] }} className={styles.fill} />
      </div>
      <div className={styles.scrim} />
      <div className={`container ${styles.story}`} data-hero-content>
        <p className={styles.series} data-hero-item>
          {t({ id: 'DARI KEBUN HINGGA CANGKIR', en: 'THE FARM-TO-CUP EXPERIENCE' })}
        </p>
        <h1 className={styles.title}>
          <span className={styles.wide}>
            <span data-hero-item>{t({ id: 'Di Sini Setiap Biji Kopi', en: 'Where Every Bean' })}</span>
            <em data-hero-item>{t({ id: 'Memulai Perjalanannya.', en: 'Begins Its Journey.' })}</em>
          </span>
          <span className={styles.narrow}>
            <span data-hero-item>{t({ id: 'Setiap Biji', en: 'Where Every' })}</span>
            <span data-hero-item>{t({ id: 'Punya Awal', en: 'Bean Begins' })}</span>
            <em data-hero-item>{t({ id: 'di Sini.', en: 'Its Journey.' })}</em>
          </span>
        </h1>
        <p className={styles.support} data-hero-item>
          {t({ id: 'Berakar di alam, diracik lewat proses kami, dan tiba di cangkirmu.', en: 'Rooted in nature, crafted through our process, and brought to your cup.' })}
        </p>
        <div data-hero-item>
          <Button href={`#${sections.story}`} arrow="↓" variant="solid">
            {t({ id: 'Ikuti Perjalanan Kami', en: 'Explore Our Journey' })}
          </Button>
        </div>
      </div>
      <div className={`container ${styles.index}`}>
        <div className={styles.indexRow}>
          <a href={`#${sections.story}`}>
            <span aria-hidden="true">↓</span> {t({ id: 'GULIR UNTUK MENJELAJAH', en: 'SCROLL TO EXPLORE' })}
          </a>
          <p>{t({ id: 'CUPLIKAN FILM', en: 'FILM PREVIEW' })}</p>
        </div>
      </div>
    </section>
  )
}
