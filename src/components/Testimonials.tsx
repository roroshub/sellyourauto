import RevealSection from '@/components/ui/RevealSection'
import { Star } from '@/components/Icon'
import type { Testimonial } from '@/types'

const promises = [
  { big: '$0', small: 'Fees, commissions or charges' },
  { big: '48 hrs', small: 'Average offer to pickup' },
  { big: 'Coast to coast', small: 'Free pickup anywhere in Canada' },
]

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="section">
      <div className="wrap">
        <RevealSection className="section-head center">
          <h2 id="testimonials-heading" className="h2">
            Real Canadians.<br /><span className="accent">Real results.</span>
          </h2>
        </RevealSection>

        <div className="tgrid">
          {testimonials.map((t, i) => (
            <RevealSection key={t.author} delay={i * 100} as="article" className="tcard">
              <div className="stars" aria-label={`${t.stars} out of 5 stars`}>
                {Array.from({ length: t.stars }, (_, k) => <Star key={k} />)}
              </div>
              <blockquote>&ldquo;{t.text}&rdquo;</blockquote>
              <div className="tperson">
                <span className="tavatar">{t.initials}</span>
                <div>
                  <strong>{t.author}</strong>
                  <small>{t.detail}</small>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>

        <RevealSection className="promise-strip">
          {promises.map((p) => (
            <div key={p.big} className="promise">
              <strong>{p.big}</strong>
              <span>{p.small}</span>
            </div>
          ))}
        </RevealSection>
      </div>
    </section>
  )
}
