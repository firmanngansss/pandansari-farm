import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent, PointerEvent } from 'react'
import { gsap } from 'gsap'

/** Kecepatan jalan otomatis, piksel per detik. */
const SPEED = 40
/** Jeda setelah swipe/roda, agar momentum selesai dulu. */
const SETTLE = 1200
const REDUCED = '(prefers-reduced-motion: reduce)'

/**
 * Jalur berisi dua salinan slide sehingga bisa berputar tanpa ujung.
 * Swipe sentuh tetap scroll native; drag mouse, tombol, dan titik ditambahkan.
 */
export function useCarousel(count: number, blocked: boolean) {
  const track = useRef<HTMLUListElement>(null)
  const tween = useRef<gsap.core.Tween | null>(null)
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 })
  const holdUntil = useRef(0)
  const [index, setIndex] = useState(0)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [touching, setTouching] = useState(false)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(() => window.matchMedia(REDUCED).matches)

  /** Jarak antar slide dan panjang satu putaran. */
  const measure = useCallback(() => {
    const items = track.current!.children as HTMLCollectionOf<HTMLElement>
    const loop = items[count].offsetLeft - items[0].offsetLeft
    return { loop, step: loop / count }
  }, [count])

  /** Pindah diam-diam ke salinan kembarannya saat mencapai ujung. */
  const wrap = useCallback(() => {
    const el = track.current!
    const { loop } = measure()
    const shift = el.scrollLeft < 1 ? loop : el.scrollLeft > loop + 1 ? -loop : 0
    if (!shift) return
    el.scrollLeft += shift
    drag.current.left += shift
  }, [measure])

  const stop = useCallback(() => {
    tween.current?.kill()
    tween.current = null
  }, [])

  const tweenTo = useCallback(
    (left: number) => {
      const el = track.current!
      stop()
      if (reduced) {
        el.scrollLeft = left
        return
      }
      tween.current = gsap.to(el, { scrollLeft: left, duration: 0.8, ease: 'power2.inOut', onComplete: stop })
    },
    [reduced, stop],
  )

  const move = (direction: 1 | -1) => {
    const el = track.current!
    const { loop, step } = measure()
    stop()
    let current = Math.round(el.scrollLeft / step)
    if (direction < 0 && current <= 0) {
      el.scrollLeft += loop
      current += count
    } else if (direction > 0 && current >= count) {
      el.scrollLeft -= loop
      current -= count
    }
    tweenTo((current + direction) * step)
  }

  const goTo = (target: number) => tweenTo(target * measure().step)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const media = window.matchMedia(REDUCED)
    const onMotion = () => setReduced(media.matches)
    const onScroll = () => {
      if (!tween.current) wrap()
      setIndex(Math.round(el.scrollLeft / measure().step) % count)
    }
    const resize = new ResizeObserver(() => wrap())
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 })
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
  }, [count, measure, stop, wrap])

  const playing = !reduced && !paused && !hover && !focus && !touching && !blocked && visible

  useEffect(() => {
    if (!playing) return
    const el = track.current!
    // Posisi pecahan disimpan sendiri karena scrollLeft dibulatkan browser
    let position = el.scrollLeft
    const tick = (_time: number, delta: number) => {
      if (tween.current || drag.current.active || performance.now() < holdUntil.current) {
        position = el.scrollLeft
        return
      }
      if (Math.abs(el.scrollLeft - position) > 2) position = el.scrollLeft
      position += (SPEED * Math.min(delta, 50)) / 1000
      const { loop } = measure()
      if (position > loop) position -= loop
      el.scrollLeft = position
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [playing, measure])

  const hold = () => {
    stop()
    holdUntil.current = performance.now() + SETTLE
  }

  const endDrag = () => {
    drag.current.active = false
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
    onTouchEnd: () => {
      hold()
      setTouching(false)
    },
    onTouchCancel: () => {
      hold()
      setTouching(false)
    },
    onWheel: hold,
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

  return { track, index, move, goTo, paused, setPaused, reduced, trackProps, rootProps }
}
