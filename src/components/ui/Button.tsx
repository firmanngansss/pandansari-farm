import { useLang } from '../../i18n/context'
import type { ReactNode } from 'react'
import styles from './ui.module.css'

type Props = {
  children: ReactNode
  href: string
  arrow: '↓' | '↗'
  variant?: 'solid' | 'outline' | 'text'
  className?: string
}

/** Tautan bergaya tombol. href kosong = belum tersedia (nonaktif). */
export function Button({ children, href, arrow, variant = 'text', className = '' }: Props) {
  const { t } = useLang()
  const external = href.startsWith('http')
  return (
    <a
      className={`${styles.button} ${styles[variant]} ${className}`}
      href={href || undefined}
      aria-disabled={href ? undefined : true}
      title={href ? undefined : t({ id: 'Tautan belum tersedia', en: 'Link not available yet' })}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      <span>{children}</span>
      <span className={styles.arrow} aria-hidden="true">
        {arrow}
      </span>
    </a>
  )
}
