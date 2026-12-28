import type { Photo } from '../../content/site'
import styles from './ui.module.css'

const WIDTHS = [480, 800, 1200, 1600, 2400]

const src = (id: string, width: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=75`

type Props = {
  photo: Photo
  sizes: string
  priority?: boolean
  className?: string
  /** Menandai wadah untuk animasi, mis. data-reveal */
  reveal?: 'bloom'
  parallax?: boolean
  decorative?: boolean
}

/** Foto yang mengisi wadahnya. Ukuran wadah ditentukan oleh className. */
export function Picture({ photo, sizes, priority, className = '', reveal, parallax, decorative }: Props) {
  return (
    <div className={`${styles.picture} ${className}`} data-reveal={reveal}>
      <img
        src={src(photo.id, 1200)}
        srcSet={WIDTHS.map((w) => `${src(photo.id, w)} ${w}w`).join(', ')}
        sizes={sizes}
        alt={decorative ? '' : photo.alt}
        style={{ objectPosition: photo.focus }}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        data-parallax={parallax ? '' : undefined}
      />
    </div>
  )
}
