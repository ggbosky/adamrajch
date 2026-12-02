import { useEffect, useRef } from 'react'

/**
 * Pulls its child toward the cursor. The padded wrapper extends the
 * "field" beyond the element itself. Disabled on touch and reduced motion.
 */
export default function Magnetic({ children, strength = 0.32, className = '' }) {
  const field = useRef(null)
  const body = useRef(null)

  useEffect(() => {
    const f = field.current
    const b = body.current
    if (!f || !b) return
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!mq.matches) return

    let raf = 0
    const move = (e) => {
      const r = f.getBoundingClientRect()
      const x = e.clientX - (r.left + r.width / 2)
      const y = e.clientY - (r.top + r.height / 2)
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        b.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`
      })
    }
    const leave = () => {
      cancelAnimationFrame(raf)
      b.style.transform = 'translate3d(0,0,0)'
    }
    f.addEventListener('pointermove', move)
    f.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      f.removeEventListener('pointermove', move)
      f.removeEventListener('pointerleave', leave)
    }
  }, [strength])

  return (
    <div ref={field} className={`-m-6 inline-block p-6 ${className}`}>
      <div ref={body} className="transition-transform duration-700 ease-expo will-change-transform">
        {children}
      </div>
    </div>
  )
}
