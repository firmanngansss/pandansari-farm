import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LanguageContext } from './context'
import type { Lang } from './context'

const KEY = 'lang'

/** ?lang=en pada link mengalahkan pilihan tersimpan; bawaan Bahasa Indonesia. */
function initialLang(): Lang {
  let saved: string | null = null
  try {
    saved = localStorage.getItem(KEY)
  } catch {
    // Penyimpanan diblokir: pakai bawaan
  }
  const value = new URLSearchParams(location.search).get('lang') ?? saved
  return value === 'en' ? 'en' : 'id'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  const shown = useRef(lang)

  useEffect(() => {
    document.documentElement.lang = lang
    // Saat pertama dimuat tidak perlu: perhitungan ulang itu mahal di ponsel
    if (shown.current === lang) return
    shown.current = lang
    // Panjang teks berubah, jadi posisi animasi scroll dihitung ulang
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [lang])

  const choose = (next: Lang) => {
    setLang(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // Tidak tersimpan, tetap berganti
    }
  }

  return <LanguageContext value={{ lang, setLang: choose }}>{children}</LanguageContext>
}
