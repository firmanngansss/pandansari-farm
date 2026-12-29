import type { RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { isOff } from './debug'

gsap.registerPlugin(useGSAP, ScrollTrigger)
// Bilah alamat ponsel yang muncul/hilang tidak perlu memicu hitung ulang
ScrollTrigger.config({ ignoreMobileResize: true })

/**
 * Gerak muncul dibaca dari atribut data-*. Parallax ada di styles/parallax.css.
 * Elemen tetap tampil bila skrip ini tidak berjalan.
 */
export function usePageAnimations(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const media = gsap.matchMedia()

      media.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          desktop: '(min-width: 768px)',
        },
        (context) => {
          const { motion, desktop } = context.conditions as { motion: boolean; desktop: boolean }
          if (!motion || isOff('animasi')) return

          const q = gsap.utils.selector(scope)
          const once = (trigger: Element) => ({ trigger, start: 'top 90%', once: true })

          // Hero: baris judul muncul, foto zoom-out pelan
          gsap.from(q('[data-hero-item]'), {
            autoAlpha: 0,
            y: 24,
            duration: desktop ? 0.9 : 0.6,
            stagger: desktop ? 0.1 : 0.06,
            ease: 'power3.out',
          })
          gsap.from(q('[data-hero-media]'), { scale: 1.08, duration: 2.4, ease: 'power2.out' })

          // Muncul bertahap: elemen yang masuk bersamaan diberi stagger
          const items = new Set<Element>([
            ...q('[data-reveal="up"]'),
            ...q('[data-stagger-item]'),
            ...q('[data-steps]').flatMap((box: Element) => [...box.children]),
          ])
          const targets = [...items]
          gsap.set(targets, { opacity: 0, y: desktop ? 36 : 24 })
          ScrollTrigger.batch(targets, {
            start: 'top 88%',
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', overwrite: true }),
          })

          // Foto "mekar": naik pelan sambil membesar dan memudar masuk
          q('[data-reveal="bloom"]').forEach((el: Element) => {
            gsap.from(el, {
              opacity: 0,
              y: desktop ? 56 : 32,
              scale: 0.94,
              duration: 1.4,
              ease: 'expo.out',
              scrollTrigger: once(el),
            })
          })
        },
      )

      // Posisi trigger dihitung ulang setelah font mengubah tinggi teks
      document.fonts.ready.then(() => ScrollTrigger.refresh())
    },
    { scope },
  )
}
