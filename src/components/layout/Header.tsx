import { useCallback, useState } from 'react'
import { useHeaderState } from '../../animations/useHeaderState'
import { LanguageToggle } from '../ui/LanguageToggle'
import { BrandMark } from '../ui/BrandMark'
import { DesktopNav } from './DesktopNav'
import { MobileMenu } from './MobileMenu'
import { TabBar } from './TabBar'
import styles from './Header.module.css'

export function Header() {
  const { stuck, active } = useHeaderState()
  const [menuOpen, setMenuOpen] = useState(false)
  const close = useCallback(() => setMenuOpen(false), [])

  return (
    <header className={`${styles.header} ${stuck ? styles.stuck : ''}`}>
      <div className={styles.pill}>
        <BrandMark />
        <div className={styles.end}>
          <DesktopNav active={active} />
          <LanguageToggle />
        </div>
      </div>
      <TabBar active={active} menuOpen={menuOpen} onMenu={() => setMenuOpen(true)} />
      <MobileMenu open={menuOpen} onClose={close} />
    </header>
  )
}
