'use client'

import { useEffect, useRef } from 'react'

export default function Background() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!ref.current) return
      const x = e.clientX
      const y = e.clientY
      ref.current.style.setProperty('--x', `${x}px`)
      ref.current.style.setProperty('--y', `${y}px`)
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <div ref={ref} className="pointer-events-none fixed inset-0 overflow-hidden">
      {/* Base black background */}
      <div className="absolute inset-0 bg-black" />
      {/* Interactive radial highlight following cursor */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), rgba(216,187,111,0.12), transparent 60%)',
        }}
      />
      {/* Subtle animated gold blobs */}
      <div className="absolute -top-16 -left-16 w-96 h-96 bg-[#d8bb6f] opacity-10 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-16 w-96 h-96 bg-[#d8bb6f] opacity-10 rounded-full blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-[#d8bb6f] opacity-10 rounded-full blur-3xl animate-blob animation-delay-4000" />
    </div>
  )
}


