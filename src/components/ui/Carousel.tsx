import { Children } from 'react'
import type { ReactNode } from 'react'
import { useCarousel } from './useCarousel'
import styles from './Carousel.module.css'

type Props = { label: string; blocked?: boolean; children: ReactNode }

export function Carousel({ label, blocked = false, children }: Props) {
  const { track, index, pages, goTo, paused, setPaused, reduced, trackProps, rootProps } = useCarousel(blocked)
  const total = Children.count(children)

  return (
    <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label={label} {...rootProps}>
      <ul ref={track} className={styles.track} data-stagger {...trackProps}>
        {Children.map(children, (child, i) => (
          <li className={styles.slide} aria-label={`${i + 1} of ${total}`} data-stagger-item>
            {child}
          </li>
        ))}
      </ul>
      <div className={styles.controls}>
        <div className={styles.dots}>
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              className={styles.dot}
              aria-label={`Go to position ${i + 1} of ${pages}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <div className={styles.arrows}>
          {!reduced && (
            <button type="button" className={styles.toggle} onClick={() => setPaused(!paused)}>
              {paused ? 'Play' : 'Pause'}
            </button>
          )}
          <button type="button" className={styles.arrow} aria-label="Previous" onClick={() => goTo(index - 1)}>
            ←
          </button>
          <button type="button" className={styles.arrow} aria-label="Next" onClick={() => goTo(index + 1)}>
            →
          </button>
        </div>
      </div>
    </div>
  )
}
