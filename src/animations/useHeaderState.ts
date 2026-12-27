import { useEffect, useState } from 'react'
import { navLinks, sections } from '../content/site'

/** Menentukan apakah header menempel dan menu mana yang aktif. */
export function useHeaderState() {
  const [stuck, setStuck] = useState(false)
  const [active, setActive] = useState<string>(sections.home)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const hero = document.getElementById(sections.home)
      setStuck(!!hero && window.scrollY > hero.offsetHeight - 84)

      const line = window.innerHeight * 0.4
      let current: string = sections.home
      for (const { id } of navLinks) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      // Section terakhir bisa lebih pendek dari layar
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections.visit
      }
      // Bagian tanpa menu sendiri mengikuti section induknya
      const contact = document.getElementById(sections.contact)
      if (contact && contact.getBoundingClientRect().top <= line) current = sections.visit
      setActive(current)
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return { stuck, active }
}
