import { useLang } from '../../i18n/context'
import { useEffect, useRef, useState } from 'react'
import { navItems, sections } from '../../content/site'
import type { NavItem } from '../../content/site'
import styles from './Header.module.css'

function Group({ item, active }: { item: NavItem; active: string }) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLLIElement>(null)
  const current = item.children!.some((child) => child.id === active)

  useEffect(() => {
    if (!open) return
    const outside = (event: Event) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      ref.current?.querySelector('button')?.focus()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <li ref={ref} className={styles.group}>
      <button type="button" className={`${styles.groupButton} ${current ? styles.current : ''}`} aria-expanded={open} onClick={() => setOpen(!open)}>
        {t(item.label)} <span aria-hidden="true">▾</span>
      </button>
      <ul className={styles.submenu} hidden={!open}>
        {item.children!.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
              {t(label)}
            </a>
          </li>
        ))}
      </ul>
    </li>
  )
}

export function DesktopNav({ active }: { active: string }) {
  const { t } = useLang()
  return (
    <nav aria-label={t({ id: 'Utama', en: 'Main' })} className={styles.nav}>
      <ul className={styles.list}>
        {navItems.map((item) =>
          item.children ? (
            <Group key={item.id} item={item} active={active} />
          ) : (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={item.id === sections.visit ? styles.contact : undefined}
                aria-current={active === item.id ? 'location' : undefined}
              >
                {t(item.label)}
              </a>
            </li>
          ),
        )}
      </ul>
    </nav>
  )
}
