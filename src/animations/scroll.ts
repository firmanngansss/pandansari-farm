import type Lenis from 'lenis'

/** Instance Lenis aktif; null bila pengguna memilih reduced motion. */
let lenis: Lenis | null = null

/** Gulir saat tombol/menu diklik: mulai pelan, lalu melambat saat sampai. */
export const anchorScroll = {
  duration: 2.2,
  easing: (t: number) => -(Math.cos(Math.PI * t) - 1) / 2,
}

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
  if (lenis) lenis.scrollTo(target, anchorScroll)
  else target.scrollIntoView()
  history.replaceState(null, '', `#${id}`)
}
