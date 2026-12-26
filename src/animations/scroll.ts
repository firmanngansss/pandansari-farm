import type Lenis from 'lenis'

/** Instance Lenis aktif; null bila pengguna memilih reduced motion. */
let lenis: Lenis | null = null

export const setLenis = (instance: Lenis | null) => {
  lenis = instance
}

export const lockScroll = () => {
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
}

export const unlockScroll = () => {
  document.documentElement.style.overflow = ''
  lenis?.start()
}

export const scrollToSection = (id: string) => {
  const target = document.getElementById(id)
  if (!target) return
  if (lenis) lenis.scrollTo(target)
  else target.scrollIntoView()
  history.replaceState(null, '', `#${id}`)
}
