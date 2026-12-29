import { useLang } from '../../i18n/context'
import type { Photo } from '../../content/site'
import styles from './ui.module.css'

// Lebih dari 1600 px membuat gulir berat tanpa beda yang terlihat jelas
const WIDTHS = [480, 800, 1200, 1600]

const src = (id: string, width: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=70`

type Props = {
  photo: Photo
  sizes: string
  priority?: boolean
  className?: string
  /** Menandai wadah untuk animasi, mis. data-reveal */
  reveal?: 'bloom'
  parallax?: boolean
  /** Di ponsel, minta potongan tegak agar file yang diunduh lebih kecil */
  portrait?: { ratio: string; widths: number[] }
  decorative?: boolean
}

/** Foto yang mengisi wadahnya. Ukuran wadah ditentukan oleh className. */
export function Picture({ photo, sizes, priority, className = '', reveal, parallax, portrait, decorative }: Props) {
  const { t } = useLang()
  return (
    <div className={`${styles.picture} ${className}`} data-reveal={reveal} data-parallax-frame={parallax ? '' : undefined}>
      <picture>
        {portrait && (
          <source
            media="(max-width: 767px)"
            srcSet={portrait.widths.map((w) => `${src(photo.id, w)}&ar=${portrait.ratio} ${w}w`).join(', ')}
            sizes="100vw"
          />
        )}
        <img
          src={src(photo.id, 1200)}
          srcSet={WIDTHS.map((w) => `${src(photo.id, w)} ${w}w`).join(', ')}
          sizes={sizes}
          alt={decorative ? '' : t(photo.alt)}
          style={{ objectPosition: photo.focus }}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          data-parallax={parallax ? '' : undefined}
        />
      </picture>
    </div>
  )
}
