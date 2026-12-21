import { useEffect, useRef } from 'react'

// Moves the glow with a transform on its own element. Setting CSS variables on
// <html> made the browser restyle the whole page on every mouse move, which is
// what made desktop feel laggy.
export default function CursorGlow() {
  const glowRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const glow = glowRef.current
    if (!glow) return undefined
    let frame = 0
    let pending = null

    const move = (event) => {
      pending = { x: event.clientX, y: event.clientY }
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        if (pending) {
          glow.style.transform = `translate3d(${pending.x}px, ${pending.y}px, 0) translate(-50%, -50%)`
          glow.classList.add('is-active')
        }
        pending = null
        frame = 0
      })
    }

    const leave = () => glow.classList.remove('is-active')

    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('mouseleave', leave)

    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
      glow.classList.remove('is-active')
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
}
