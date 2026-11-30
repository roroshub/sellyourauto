'use client'

import { useEffect, useRef, useState } from 'react'
import RevealSection from '@/components/ui/RevealSection'
import Icon, { CarTop } from '@/components/Icon'
import type { Step } from '@/types'

interface HowItWorksProps {
  heading: string
  steps: Step[]
}

/*
 * The road: as the visitor scrolls through this section, a car drives along the road
 * and each step lights up as the car reaches it.
 */
export default function HowItWorks({ heading, steps }: HowItWorksProps) {
  const roadRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = roadRef.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the road's top hits 85% of the viewport, 1 when its bottom reaches 45%
      const start = vh * 0.85
      const end = vh * 0.45
      const total = start - end + r.height
      const p = Math.min(1, Math.max(0, (start - r.top) / total))
      setProgress(p)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Each stop sits at the centre of its card: 1/6, 3/6, 5/6 of the road
  const stops = steps.map((_, i) => (2 * i + 1) / (2 * steps.length))

  return (
    <section id="how-it-works" aria-labelledby="hiw-heading" className="section hiw">
      <div className="wrap">
        <RevealSection className="hiw-head">
          <h2 id="hiw-heading" className="h2">
            {heading.split('\n').map((line, i, arr) => (
              <span key={i} className={i === arr.length - 1 ? 'accent' : undefined}>{line}{i < arr.length - 1 && <br />}</span>
            ))}
          </h2>
          <p className="lead">No dealerships, no paperwork headaches, no waiting weeks. Here&rsquo;s exactly how easy it is.</p>
        </RevealSection>

        <div className="road-wrap" ref={roadRef} style={{ '--p': progress } as React.CSSProperties}>
          <div className="road" aria-hidden="true">
            <div className="road-fill" />
            <div className="road-car"><CarTop /></div>
          </div>
          <ol className="steps">
            {steps.map((step, i) => (
              <li key={step.num} className={`step${progress >= stops[i] - 0.02 ? ' passed' : ''}`}>
                <span className="step-num">{step.num}</span>
                <h3 className="h3">{step.title}</h3>
                <p>{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>

        <RevealSection className="hiw-cta">
          <a href="#appraisal" className="btn btn-primary">Start My Free Appraisal <Icon name="arrow" size={18} stroke={2.2} /></a>
          <small>No obligation. Takes 2 minutes.</small>
        </RevealSection>
      </div>
    </section>
  )
}
