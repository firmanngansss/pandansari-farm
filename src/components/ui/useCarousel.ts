import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent, MouseEvent } from 'react'
import { gsap } from 'gsap'

const DELAY = 4500
const REDUCED = '(prefers-reduced-motion: reduce)'

/**
 * Carousel di atas scroll horizontal bawaan: swipe sentuh tetap native,
 * ditambah drag mouse, tombol, indikator, dan autoplay.
 */
export function useCarousel(blocked: boolean) {
  const track = useRef<HTMLUListElement>(null)
  const tween = useRef<gsap.core.Tween | null>(null)
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 })
  const [index, setIndex] = useState(0)
  const [pages, setPages] = useState(1)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [touching, setTouching] = useState(false)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(() => window.matchMedia(REDUCED).matches)

  /** Posisi scroll tiap slide, tanpa duplikat di ujung kanan. */
  const stops = useCallback(() => {
    const el = track.current
    if (!el || !el.children.length) return [0]
    const max = el.scrollWidth - el.clientWidth
    const first = (el.children[0] as HTMLElement).offsetLeft
    const all = [...el.children].map((child) => Math.min((child as HTMLElement).offsetLeft - first, max))
    return all.filter((value, i) => i === 0 || value - all[i - 1] > 2)
  }, [])

  const nearest = useCallback(() => {
    const left = track.current?.scrollLeft ?? 0
    return stops().reduce((best, value, i, all) => (Math.abs(value - left) < Math.abs(all[best] - left) ? i : best), 0)
  }, [stops])

  const stop = useCallback(() => {
    tween.current?.kill()
    tween.current = null
    if (track.current) track.current.style.scrollSnapType = ''
  }, [])

  const goTo = useCallback(
    (target: number) => {
      const el = track.current
      if (!el) return
      const all = stops()
      const next = (target + all.length) % all.length
      stop()
      setIndex(next)
      if (reduced) {
        el.scrollLeft = all[next]
        return
      }
      el.style.scrollSnapType = 'none'
      tween.current = gsap.to(el, { scrollLeft: all[next], duration: 1.1, ease: 'power2.inOut', onComplete: stop })
    },
    [reduced, stop, stops],
  )

  useEffect(() => {
    const el = track.current
    if (!el) return
    const media = window.matchMedia(REDUCED)
    const onMotion = () => setReduced(media.matches)
    const onScroll = () => {
      if (!tween.current) setIndex(nearest())
    }
    const resize = new ResizeObserver(() => {
      setPages(stops().length)
      setIndex(nearest())
    })
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 })
    resize.observe(el)
    seen.observe(el)
    el.addEventListener('scroll', onScroll, { passive: true })
    media.addEventListener('change', onMotion)
    return () => {
      resize.disconnect()
      seen.disconnect()
      el.removeEventListener('scroll', onScroll)
      media.removeEventListener('change', onMotion)
      stop()
    }
  }, [nearest, stop, stops])

  const playing = !reduced && !paused && !hover && !focus && !touching && !blocked && visible && pages > 1

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      if (!document.hidden) goTo(nearest() + 1)
    }, DELAY)
    return () => window.clearInterval(timer)
  }, [playing, goTo, nearest])

  const endDrag = () => {
    const state = drag.current
    if (!state.active) return
    state.active = false
    if (state.moved) goTo(nearest())
  }

  const trackProps = {
    onPointerDown: (event: PointerEvent) => {
      stop()
      if (event.pointerType !== 'mouse' || event.button !== 0) return
      drag.current = { active: true, moved: false, x: event.clientX, left: track.current!.scrollLeft }
    },
    onPointerMove: (event: PointerEvent) => {
      const state = drag.current
      if (!state.active) return
      const delta = event.clientX - state.x
      if (!state.moved && Math.abs(delta) < 6) return
      if (!state.moved) {
        state.moved = true
        track.current!.setPointerCapture(event.pointerId)
        track.current!.style.scrollSnapType = 'none'
      }
      track.current!.scrollLeft = state.left - delta
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onPointerLeave: endDrag,
    onTouchStart: () => {
      stop()
      setTouching(true)
    },
    onTouchEnd: () => setTouching(false),
    onTouchCancel: () => setTouching(false),
    onWheel: stop,
    // Klik yang berasal dari drag tidak boleh membuka apa pun
    onClickCapture: (event: MouseEvent) => {
      if (!drag.current.moved) return
      event.preventDefault()
      event.stopPropagation()
      drag.current.moved = false
    },
  }

  const rootProps = {
    onPointerEnter: (event: PointerEvent) => event.pointerType === 'mouse' && setHover(true),
    onPointerLeave: () => setHover(false),
    onFocus: (event: { target: Element }) => setFocus(event.target.matches(':focus-visible')),
    onBlur: () => setFocus(false),
  }

  return { track, index, pages, goTo, paused, setPaused, reduced, trackProps, rootProps }
}
