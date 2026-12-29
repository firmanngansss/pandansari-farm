import { createContext, useContext } from 'react'

export type Lang = 'id' | 'en'
/** Satu teks dalam dua bahasa. */
export type Text = Record<Lang, string>

export const LanguageContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: 'id',
  setLang: () => {},
})

export function useLang() {
  const { lang, setLang } = useContext(LanguageContext)
  return { lang, setLang, t: (text: Text) => text[lang] }
}
