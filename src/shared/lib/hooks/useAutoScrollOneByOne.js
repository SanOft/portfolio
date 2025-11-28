/** @format */

import { useEffect } from 'react'

export function useAutoScrollOneByOne(ref, { interval = 3000, stepPx = 0 } = {}) {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const el = ref.current
    if (!el || !stepPx) return

    let id = null,
      paused = false

    const play = () => {
      id = window.setInterval(() => {
        if (!paused) el.scrollBy({ left: stepPx, behavior: 'smooth' })
      }, interval)
    }

    const onEnter = () => {
      paused = true
    }
    const onLeave = () => {
      paused = false
    }

    play()
    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('mouseleave', onLeave)

    return () => {
      if (id) window.clearInterval(id)
      el.removeEventListener('mouseenter', onEnter)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [ref, interval, stepPx])
}
