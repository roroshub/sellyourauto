import RevealSection from '@/components/ui/RevealSection'
import Icon from '@/components/Icon'
import type { Pillar } from '@/types'

interface AboutProps {
  heading: string
  body1: string
  body2: string
  pillars: Pillar[]
}

const C = 200
const R = 160
const pt = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180
  return [C + r * Math.sin(a), C - r * Math.cos(a)] as const
}
const arc = (from: number, to: number, r = R) => {
  const [x1, y1] = pt(from, r)
  const [x2, y2] = pt(to, r)
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`
}
const ticks = Array.from({ length: 25 }, (_, i) => -120 + i * 10)

/* Speedometer that sweeps into the "best offer" zone when it scrolls into view */
function Gauge() {
  return (
    <svg className="gauge" viewBox="0 0 400 290" aria-hidden="true">
      <path d={arc(-120, 120)} stroke="rgba(255,255,255,0.1)" strokeWidth="18" strokeLinecap="round" fill="none" />
      <path className="gauge-arc-hot" d={arc(-120, 120)} pathLength={520} stroke="url(#gaugeHot)" strokeWidth="18" strokeLinecap="round" fill="none" />
      {ticks.map((t, i) => {
        const [x1, y1] = pt(t, 132)
        const [x2, y2] = pt(t, i % 4 === 0 ? 112 : 122)
        return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke={t >= 70 ? '#4FE3FF' : 'rgba(255,255,255,0.35)'} strokeWidth={i % 4 === 0 ? 3 : 1.5} strokeLinecap="round" />
      })}
      <text x={pt(-120, 108)[0] + 18} y={pt(-120, 108)[1] + 6} fill="rgba(255,255,255,0.45)" fontSize="13" fontWeight="600">Trade-in</text>
      <text x={pt(120, 108)[0] - 18} y={pt(120, 108)[1] + 6} fill="#4FE3FF" fontSize="13" fontWeight="700" textAnchor="end">Your offer</text>
      <g className="gauge-needle">
        <path d="M196 200 L200 62 L204 200 Z" fill="#4FE3FF" />
        <path d="M196 200 L200 62 L204 200 Z" fill="url(#needleGlow)" />
      </g>
      <circle cx={C} cy={C} r="16" fill="#060B26" stroke="#4FE3FF" strokeWidth="3" />
      <circle cx={C} cy={C} r="5" fill="#4FE3FF" />
      <defs>
        <linearGradient id="gaugeHot" x1="40" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1A2766" />
          <stop offset="0.6" stopColor="#00B2D8" />
          <stop offset="1" stopColor="#4FE3FF" />
        </linearGradient>
        <linearGradient id="needleGlow" x1="200" y1="62" x2="200" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function About({ heading, body1, body2, pillars }: AboutProps) {
  return (
    <section id="about" aria-labelledby="about-heading" className="section">
      <div className="wrap about-grid">
        <RevealSection>
          <div className="gauge-card">
            <Gauge />
            <div className="gauge-readout">
              <strong>Top dollar, guaranteed</strong>
              <span>The number you see is the number you get.</span>
            </div>
            <p className="quote">
              &ldquo;Selling your car should take minutes, not months. We built the process Canadians actually deserve.&rdquo;
            </p>
          </div>
        </RevealSection>

        <RevealSection delay={120}>
          <h2 id="about-heading" className="h2">
            {heading.split('\n').map((line, i, arr) => (
              <span key={i} className={i === arr.length - 1 ? 'accent' : undefined}>{line}{i < arr.length - 1 && <br />}</span>
            ))}
          </h2>
          <p className="lead" style={{ marginTop: 24 }}>{body1}</p>
          <p className="lead" style={{ marginTop: 14 }}>{body2}</p>

          <div className="pillars">
            {pillars.map((p) => (
              <div key={p.title} className="pillar">
                <span className="icon-chip"><Icon name={p.icon} /></span>
                <div>
                  <strong>{p.title}</strong>
                  <p>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <a href="#appraisal" className="btn btn-dark" style={{ marginTop: 32 }}>Get My Free Offer <Icon name="arrow" size={18} stroke={2.2} /></a>
        </RevealSection>
      </div>
    </section>
  )
}
