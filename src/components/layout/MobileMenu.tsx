import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import { navLinks } from '../../content/site'
import { lockScroll, scrollToSection, unlockScroll } from '../../animations/scroll'
import { BrandMark } from '../ui/BrandMark'
import styles from './Header.module.css'

/** <dialog> bawaan browser sudah memberi focus trap dan tombol Escape. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog || !open) return
    dialog.showModal()
    lockScroll()
    const desktop = window.matchMedia('(min-width: 768px)')
    desktop.addEventListener('change', onClose)
    return () => {
      desktop.removeEventListener('change', onClose)
      dialog.close()
      unlockScroll()
    }
  }, [open, onClose])

  const go = (event: MouseEvent, id: string) => {
    event.preventDefault()
    event.stopPropagation()
    onClose()
    // Tunggu dialog tertutup dan scroll aktif kembali
    setTimeout(() => scrollToSection(id), 0)
  }

  return (
    <dialog ref={ref} className={styles.drawer} aria-label="Menu" onCancel={onClose} data-lenis-prevent>
      <div className={styles.drawerHeader}>
        <BrandMark />
        <button type="button" className={styles.closeButton} onClick={onClose} autoFocus>
          Close <span aria-hidden="true">×</span>
        </button>
      </div>
      <nav aria-label="Menu mobile">
        <ul className={styles.destinations}>
          {navLinks.map(({ id, label }, index) => (
            <li key={id}>
              <a href={`#${id}`} onClick={(event) => go(event, id)}>
                <span aria-hidden="true">0{index + 1}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.signature}>
        <p>PANDANSARI FARM</p>
        <p>From Our Farm, Through Our Craft.</p>
      </div>
    </dialog>
  )
}
