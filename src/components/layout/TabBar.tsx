import { useLang } from '../../i18n/context'
import { sections } from '../../content/site'
import styles from './TabBar.module.css'

const TABS = [
  { label: { id: 'Beranda', en: 'Home' }, id: sections.home, covers: [sections.home], icon: 'M4 11 12 4l8 7v9h-5v-6H9v6H4z' },
  {
    label: { id: 'Cerita', en: 'Story' },
    id: sections.story,
    covers: [sections.story, sections.farm, sections.process],
    icon: 'M12 21V9m0 3C7 12 4 9 4 4c5 0 8 3 8 8zm0 2c5 0 8-3 8-8-5 0-8 3-8 8z',
  },
  { label: { id: 'Kopi', en: 'Coffee' }, id: sections.coffee, covers: [sections.coffee], icon: 'M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zm12 2h1a3 3 0 0 1 0 6h-1M8 2v3m4-3v3' },
  { label: { id: 'Kunjungi', en: 'Visit' }, id: sections.visit, covers: [sections.visit], icon: 'M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zm0-9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
]

const Icon = ({ path }: { path: string }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>
)

type Props = { active: string; menuOpen: boolean; onMenu: () => void }

/** Navigasi bawah khusus ponsel (di bawah 768px). */
export function TabBar({ active, menuOpen, onMenu }: Props) {
  const { t } = useLang()
  const inTabs = TABS.some((tab) => (tab.covers as string[]).includes(active))

  return (
    <nav className={styles.bar} aria-label={t({ id: 'Navigasi bawah', en: 'Bottom navigation' })}>
      {TABS.map(({ label, id, covers, icon }) => (
        <a key={id} href={`#${id}`} className={styles.tab} aria-current={(covers as string[]).includes(active) ? 'location' : undefined}>
          <Icon path={icon} />
          {t(label)}
        </a>
      ))}
      <button type="button" className={`${styles.tab} ${inTabs ? '' : styles.on}`} aria-haspopup="dialog" aria-expanded={menuOpen} onClick={onMenu}>
        <Icon path="M4 7h16M4 12h16M4 17h16" />
        Menu
      </button>
    </nav>
  )
}
