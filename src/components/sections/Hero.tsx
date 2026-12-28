import { photos, sections } from '../../content/site'
import { Button } from '../ui/Button'
import { Picture } from '../ui/Picture'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section id={sections.home} className={styles.hero} data-section data-hero>
      <div className={styles.media} data-hero-media>
        {/* Ganti dengan <video> saat film tersedia */}
        <Picture photo={photos.hero} sizes="(max-width: 767px) 220vw, 100vw" priority className={styles.fill} />
      </div>
      <div className={styles.scrim} />
      <div className={`container ${styles.story}`} data-hero-content>
        <p className={styles.series} data-hero-item>
          THE FARM-TO-CUP EXPERIENCE
        </p>
        <h1 className={styles.title}>
          <span className={styles.wide}>
            <span data-hero-item>Where Every Bean</span>
            <em data-hero-item>Begins Its Journey.</em>
          </span>
          <span className={styles.narrow}>
            <span data-hero-item>Where Every</span>
            <span data-hero-item>Bean Begins</span>
            <em data-hero-item>Its Journey.</em>
          </span>
        </h1>
        <p className={styles.support} data-hero-item>
          Rooted in nature, crafted through our process, and brought to your cup.
        </p>
        <div data-hero-item>
          <Button href={`#${sections.story}`} arrow="↓" variant="solid">
            Explore Our Journey
          </Button>
        </div>
      </div>
      <div className={`container ${styles.index}`}>
        <div className={styles.indexRow}>
          <a href={`#${sections.story}`}>
            <span aria-hidden="true">↓</span> SCROLL TO EXPLORE
          </a>
          <p>FILM PREVIEW</p>
        </div>
      </div>
    </section>
  )
}
