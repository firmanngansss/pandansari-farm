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
          const once = (trigger: Element) => ({ trigger, start: 'top 85%', once: true })

          // Hero: baris judul muncul, foto zoom-out pelan
          gsap.from(q('[data-hero-item]'), {
            autoAlpha: 0,
            y: 24,
            duration: desktop ? 0.9 : 0.6,
            stagger: desktop ? 0.1 : 0.06,
            ease: 'power3.out',
          })
          gsap.from(q('[data-hero-media]'), { scale: 1.08, duration: 2.4, ease: 'power2.out' })

          q('[data-reveal="up"]').forEach((el: Element) => {
            gsap.from(el, { autoAlpha: 0, y: 24, duration: 0.8, ease: 'power2.out', scrollTrigger: once(el) })
          })

          q('[data-reveal="clip"]').forEach((el: Element) => {
            gsap.from(el, {
              ...(desktop ? { clipPath: 'inset(0% 0% 100% 0%)' } : { autoAlpha: 0 }),
              duration: desktop ? 1.1 : 0.7,
              ease: 'power3.out',
              clearProps: 'clipPath',
              scrollTrigger: once(el),
            })
          })

          if (desktop) {
            // Parallax ringan; foto diperbesar sedikit agar tepinya tidak terlihat
            q('[data-parallax]').forEach((el: Element) => {
              gsap.fromTo(
                el,
                { yPercent: -5, scale: 1.12 },
                {
                  yPercent: 5,
                  scale: 1.12,
                  ease: 'none',
                  scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
                },
              )
            })
            q('[data-stagger]').forEach((list: Element) => {
              gsap.from(list.querySelectorAll('[data-stagger-item]'), {
                autoAlpha: 0,
                y: 32,
                duration: 0.8,
                stagger: 0.12,
                ease: 'power2.out',
                scrollTrigger: once(list),
              })
            })
          } else {
            q('[data-stagger-item]').forEach((el: Element) => {
              gsap.from(el, { autoAlpha: 0, y: 24, duration: 0.6, scrollTrigger: once(el) })
            })
          }
        },
      )

      // Posisi trigger dihitung ulang setelah font mengubah tinggi teks
      document.fonts.ready.then(() => ScrollTrigger.refresh())
    },
    { scope },
  )
}
