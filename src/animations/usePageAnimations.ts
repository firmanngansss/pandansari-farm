import type { RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/**
 * Semua gerak dibaca dari atribut data-*, terpisah dari komponen konten.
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
          if (!motion) return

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

          // Parallax berlapis; di ponsel jaraknya diperkecil
          const shift = desktop ? 7 : 4
          q('[data-parallax]').forEach((el: Element) => {
            gsap.fromTo(
              el,
              { yPercent: -shift, scale: 1 + (shift * 2 + 2) / 100 },
              {
                yPercent: shift,
                scale: 1 + (shift * 2 + 2) / 100,
                ease: 'none',
                scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
              },
            )
          })

          // Hero: foto tertinggal, teks naik dan memudar lebih cepat
          const hero = q('[data-hero]')[0]
          if (hero) {
            const scrollTrigger = { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 }
            gsap.to(q('[data-hero-media]'), { yPercent: desktop ? 18 : 10, ease: 'none', scrollTrigger })
            gsap.to(q('[data-hero-content]'), { y: desktop ? -90 : -40, opacity: 0.2, ease: 'none', scrollTrigger })
          }
        },
      )

      // Posisi trigger dihitung ulang setelah font mengubah tinggi teks
      document.fonts.ready.then(() => ScrollTrigger.refresh())
    },
    { scope },
  )
}
