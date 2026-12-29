import { useLang } from '../../i18n/context'
import { useState } from 'react'
import { location, sections } from '../../content/site'
import { Button } from '../ui/Button'
import { ChapterLabel, SectionHeading } from '../ui/Typography'
import styles from './VisitUs.module.css'

const { lat, lon } = location
const bbox = [lon - 0.03, lat - 0.02, lon + 0.03, lat + 0.02].join(',')
const MAP = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`

export function VisitUs() {
  // Peta baru menangkap scroll/geser setelah pengguna mengaktifkannya
  const [active, setActive] = useState(false)
  const { t } = useLang()

  return (
    <section id={sections.visit} className={styles.section} aria-labelledby="visit-title" data-section data-sheet="dark">
      <div className={`container ${styles.layout}`}>
        <div className={styles.copy} data-steps>
          <ChapterLabel className={styles.label}>{t({ id: '08 / KUNJUNGI KAMI', en: '08 / VISIT US' })}</ChapterLabel>
          <SectionHeading id="visit-title" first={t({ id: 'Temukan Jalan', en: 'Find Your Way' })} second={t({ id: 'ke Pandansari.', en: 'to Pandansari.' })} className={styles.title} />
          <address className={styles.address} data-reveal="up">
            {location.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <p className={styles.note}>
            {t({ id: 'Penanda menunjukkan titik acuan Desa Pandansari, bukan lokasi pasti kebun atau fasilitasnya. Mohon hubungi pihak kebun sebelum berkunjung.', en: 'The marker shows a reference point for Pandansari village, not the confirmed location of the farm or its facilities. Please arrange any visit with the farm first.' })}
          </p>
          <Button href={DIRECTIONS} arrow="↗" variant="solid">
            {t({ id: 'Petunjuk Arah', en: 'Get Directions' })}
          </Button>
        </div>
        <div className={styles.map} data-reveal="up" onPointerLeave={() => setActive(false)}>
          <iframe src={MAP} title={t({ id: 'Peta Desa Pandansari, Paguyangan, Brebes', en: 'Map of Pandansari village, Paguyangan, Brebes' })} loading="lazy" tabIndex={active ? 0 : -1} />
          {!active && (
            <button type="button" className={styles.activate} onClick={() => setActive(true)}>
              <span>{t({ id: 'Ketuk untuk memakai peta', en: 'Tap to use map' })}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
