import { useLang } from '../../i18n/context'
import { Children } from 'react'
import type { ReactNode } from 'react'
import { useCarousel } from './useCarousel'
import styles from './Carousel.module.css'

type Props = { label: string; blocked?: boolean; children: ReactNode }

/** Salinan kedua tetap bisa diklik, tetapi dilewati keyboard dan pembaca layar. */
const skipTab = (node: HTMLLIElement | null) => node?.querySelectorAll('button, a').forEach((el) => el.setAttribute('tabindex', '-1'))

export function Carousel({ label, blocked = false, children }: Props) {
  const slides = Children.toArray(children)
  const total = slides.length
  const { t } = useLang()
  const { track, index, move, goTo, paused, setPaused, reduced, trackProps, rootProps } = useCarousel(total, blocked)

  return (
    <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label={label} data-reveal="up" {...rootProps}>
      <ul ref={track} className={styles.track} {...trackProps}>
        {[0, 1].map((copy) =>
          slides.map((slide, i) => (
            <li
              key={`${copy}-${i}`}
              ref={copy ? skipTab : undefined}
              className={styles.slide}
              aria-label={`${i + 1} / ${total}`}
              aria-hidden={copy ? true : undefined}
            >
              {slide}
            </li>
          )),
        )}
      </ul>
      <div className={styles.controls}>
        <div className={styles.dots}>
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={styles.dot}
              aria-label={`${t({ id: 'Ke kopi', en: 'Go to coffee' })} ${i + 1} / ${total}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <div className={styles.arrows}>
          {!reduced && (
            <button type="button" className={styles.toggle} onClick={() => setPaused(!paused)}>
              {paused ? t({ id: 'Putar', en: 'Play' }) : t({ id: 'Jeda', en: 'Pause' })}
            </button>
          )}
          <button type="button" className={styles.arrow} aria-label={t({ id: 'Sebelumnya', en: 'Previous' })} onClick={() => move(-1)}>
            ←
          </button>
          <button type="button" className={styles.arrow} aria-label={t({ id: 'Berikutnya', en: 'Next' })} onClick={() => move(1)}>
            →
          </button>
        </div>
      </div>
    </div>
  )
}
