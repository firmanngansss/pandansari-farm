import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { isOff } from './debug'
import { anchorScroll, setLenis } from './scroll'

gsap.registerPlugin(ScrollTrigger)

/** Lenis digerakkan oleh ticker GSAP, jadi hanya ada satu loop animasi. */
export function useSmoothScroll() {
  useEffect(() => {
    if (isOff('lenis')) return
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ anchors: anchorScroll })
      const raf = (time: number) => lenis.raf(time * 1000)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)
      setLenis(lenis)

      return () => {
        gsap.ticker.remove(raf)
        gsap.ticker.lagSmoothing(500, 33)
        lenis.destroy()
        setLenis(null)
      }
    })

    return () => media.revert()
  }, [])
}
