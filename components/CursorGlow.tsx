'use client'

import { useEffect, useRef } from 'react'

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)
  const posRef = useRef({ x: -300, y: -300 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY }
    }

    const animate = () => {
      if (glowRef.current) {
        glowRef.current.style.left = `${posRef.current.x - 200}px`
        glowRef.current.style.top = `${posRef.current.y - 200}px`
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', updatePosition)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', updatePosition)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      {/* Large ambient glow */}
      <div
        ref={glowRef}
        className="fixed w-[400px] h-[400px] pointer-events-none z-[9998]"
        style={{
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(0,212,255,0.06) 0%, rgba(139,92,246,0.03) 50%, transparent 70%)',
          transition: 'left 0.08s linear, top 0.08s linear',
        }}
      />
    </>
  )
}
