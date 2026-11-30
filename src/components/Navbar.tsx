'use client'

import { useEffect, useState } from 'react'
import Icon from '@/components/Icon'

const links = [
  { href: '#about', label: 'About Us' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#values', label: 'Why Us' },
  { href: '#testimonials', label: 'Reviews' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav aria-label="Main navigation" className={`nav${scrolled ? ' scrolled' : ''}${open ? ' open' : ''}`}>
      <div className="wrap nav-inner">
        <a href="#hero" className="nav-logo" aria-label="SellYourAuto.ca home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="SellYourAuto.ca" />
        </a>

        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}><a className="nav-link" href={l.href}>{l.label}</a></li>
          ))}
          <li>
            <a href="#appraisal" className="btn btn-primary">Get Free Offer <Icon name="arrow" size={16} stroke={2.2} /></a>
          </li>
        </ul>

        <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="Toggle navigation menu" aria-expanded={open}>
          <span /><span /><span />
        </button>
      </div>

      <div className="mobile-menu">
        {[...links, { href: '#appraisal', label: 'Get Free Offer' }].map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </div>
    </nav>
  )
}
