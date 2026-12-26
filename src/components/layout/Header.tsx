import { useState } from 'react'
import { navLinks, sections } from '../../content/site'
import { useHeaderState } from '../../animations/useHeaderState'
import { BrandMark } from '../ui/BrandMark'
import { MobileMenu } from './MobileMenu'
import styles from './Header.module.css'

export function Header() {
  const { stuck, active } = useHeaderState()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className={`${styles.header} ${stuck ? styles.stuck : ''}`}>
      <div className={`container ${styles.bar}`}>
        <BrandMark />
        <nav aria-label="Utama" className={styles.nav}>
          <ul>
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={id === sections.contact ? styles.contact : undefined}
                  aria-current={active === id ? 'location' : undefined}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" className={styles.menuButton} aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
          Menu <span aria-hidden="true">☰</span>
        </button>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
