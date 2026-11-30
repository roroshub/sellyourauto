'use client'

import { useEffect, useRef, useState } from 'react'
import Icon from '@/components/Icon'
import Odometer from '@/components/Odometer'

interface HeroProps {
  tagline: string
  subTagline: string
}

export default function Hero({ tagline, subTagline }: HeroProps) {
  const [ready, setReady] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  // The video can finish loading before React hydrates, which would miss onCanPlay
  useEffect(() => {
    const v = videoRef.current
    if (v && v.readyState >= 3) setReady(true)
  }, [])
  const words = tagline.split(' ')
  const lead = words.slice(0, -3).join(' ')
  const tail = words.slice(-3).join(' ')

  return (
    <section id="hero" className="hero" aria-label="Sell your car for the best price">
      <div className="hero-media" aria-hidden="true">
        <video ref={videoRef} autoPlay muted loop playsInline preload="auto" onCanPlay={() => setReady(true)} className={ready ? 'ready' : ''}>
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-beam" aria-hidden="true" />

      <div className="wrap hero-content">
        <h1 className="display reveal">
          {lead} <span className="accent">{tail}</span>
        </h1>
        <p className="hero-sub reveal">
          {subTagline} Fill out one quick form and get a real, guaranteed offer in minutes. Zero fees, zero stress.
        </p>
        <div className="hero-ctas reveal">
          <a href="#appraisal" className="btn btn-primary">Get My Free Offer <Icon name="arrow" size={18} stroke={2.2} /></a>
          <a href="#how-it-works" className="btn btn-ghost">How It Works</a>
        </div>
        <div className="hero-meter reveal">
          <Odometer value="48" unit="hrs" />
          <p className="hero-meter-label">Average time from offer to pickup, anywhere in Canada.</p>
        </div>
      </div>

      <div className="hero-road" aria-hidden="true" />
    </section>
  )
}
