import RevealSection from '@/components/ui/RevealSection'
import Icon from '@/components/Icon'
import type { Value } from '@/types'

export default function Values({ values }: { values: Value[] }) {
  return (
    <section id="values" aria-labelledby="values-heading" className="section values">
      <div className="wrap">
        <RevealSection className="section-head center">
          <h2 id="values-heading" className="h2">
            Six promises<br /><span className="accent">we actually keep.</span>
          </h2>
        </RevealSection>

        <div className="values-grid">
          {values.map((v, i) => (
            <RevealSection key={v.title} delay={i * 70} className="value">
              <span className="value-n">0{i + 1}</span>
              <span className="icon-chip"><Icon name={v.icon} /></span>
              <h3 className="h3">{v.title}</h3>
              <p>{v.desc}</p>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  )
}
