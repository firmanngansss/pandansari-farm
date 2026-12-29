import { useLang } from '../../i18n/context'
import styles from './LanguageToggle.module.css'

const OPTIONS = [
  { code: 'id', name: 'Bahasa Indonesia' },
  { code: 'en', name: 'English' },
] as const

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLang()

  return (
    <div className={`${styles.toggle} ${className}`} role="group" aria-label={t({ id: 'Pilih bahasa', en: 'Choose language' })}>
      {OPTIONS.map(({ code, name }) => (
        <button key={code} type="button" lang={code} title={name} aria-pressed={lang === code} onClick={() => setLang(code)}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
