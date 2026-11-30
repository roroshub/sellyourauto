'use client'

import { useEffect, useRef, useState } from 'react'

/* Rolling odometer wheels: each digit spins through two full turns before landing */
export default function Odometer({ value, unit }: { value: string; unit?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [go, setGo] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setGo(true); obs.disconnect() }
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const digits = value.split('')
  const strip = Array.from({ length: 30 }, (_, i) => i % 10)

  return (
    <div ref={ref} className="odo" role="img" aria-label={`${value} ${unit ?? ''}`.trim()}>
      {digits.map((d, i) => {
        const n = Number(d)
        const landing = 20 + n
        return (
          <span className="odo-digit" key={i} aria-hidden="true">
            <span
              className="odo-strip"
              style={{ transform: `translateY(${go ? -landing * 1.1 : 0}em)`, transitionDelay: `${i * 0.18}s` }}
            >
              {strip.map((s, k) => <span key={k}>{s}</span>)}
            </span>
          </span>
        )
      })}
      {unit && <span className="odo-unit" aria-hidden="true">{unit}</span>}
    </div>
  )
}
