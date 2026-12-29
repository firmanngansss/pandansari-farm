import { useLang } from '../../i18n/context'
import mark from '../../assets/icons/botanical-mark.svg'
import { sections } from '../../content/site'
import styles from './ui.module.css'

export function BrandMark() {
  const { t } = useLang()
  return (
    <a className={styles.brand} href={`#${sections.home}`} aria-label={t({ id: 'Pandansari Farm, ke atas', en: 'Pandansari Farm, back to top' })}>
      <img src={mark} alt="" width={33} height={34} />
      <span className={styles.lettering} aria-hidden="true">
        <span className={styles.brandName}>Pandansari</span>
        <span className={styles.brandFarm}>F A R M</span>
      </span>
    </a>
  )
}
