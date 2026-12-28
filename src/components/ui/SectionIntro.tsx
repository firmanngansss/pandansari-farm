import { ChapterLabel, SectionHeading } from './Typography'
import styles from './SectionIntro.module.css'

type Props = { label: string; id: string; first: string; second: string; text: string }

/** Kepala section: label bab, judul dua baris, dan paragraf pengantar. */
export function SectionIntro({ label, id, first, second, text }: Props) {
  return (
    <div className={styles.intro}>
      <div className={styles.title} data-steps>
        <ChapterLabel>{label}</ChapterLabel>
        <SectionHeading id={id} first={first} second={second} className={styles.heading} />
      </div>
      <p className={styles.text} data-reveal="up">
        {text}
      </p>
    </div>
  )
}
