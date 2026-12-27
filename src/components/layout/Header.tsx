import { useState } from 'react'
import { useHeaderState } from '../../animations/useHeaderState'
import { BrandMark } from '../ui/BrandMark'
import { DesktopNav } from './DesktopNav'
import { MobileMenu } from './MobileMenu'
import styles from './Header.module.css'

export function Header() {
  const { stuck, active } = useHeaderState()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className={`${styles.header} ${stuck ? styles.stuck : ''}`}>
      <div className={`container ${styles.bar}`}>
        <BrandMark />
        <DesktopNav active={active} />
        <button type="button" className={styles.menuButton} aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
          Menu <span aria-hidden="true">☰</span>
        </button>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
