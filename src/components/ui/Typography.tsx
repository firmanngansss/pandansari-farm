import type { ReactNode } from 'react'
import styles from './ui.module.css'

export function ChapterLabel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`${styles.label} ${className}`}>{children}</p>
}

type HeadingProps = {
  first: string
  second: string
  className?: string
  id?: string
}

/** Judul dua baris, baris kedua italic. */
export function SectionHeading({ first, second, className = '', id }: HeadingProps) {
  return (
    <h2 id={id} className={`${styles.heading} ${className}`} data-reveal="up">
      <span>{first}</span> <em>{second}</em>
    </h2>
  )
}

export function Caption({ left, right, className = '' }: { left: string; right: string; className?: string }) {
  return (
    <div className={`${styles.caption} ${className}`}>
      <span>{left}</span>
      <span>{right}</span>
    </div>
  )
}
