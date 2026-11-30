import VehicleForm from '@/components/VehicleForm'
import RevealSection from '@/components/ui/RevealSection'
import Icon from '@/components/Icon'

const trustItems = [
  { icon: 'shield', title: 'Guaranteed Offer', desc: 'The number you see is the number you get. No last-minute lowballing.' },
  { icon: 'cash', title: 'Zero Fees', desc: 'We pay you. No commissions, no listing fees, no hidden charges.' },
  { icon: 'truck', title: 'Free Pickup', desc: 'We come to you anywhere in Canada, at your home or office.' },
  { icon: 'bolt', title: 'Instant Payment', desc: 'E-transfer issued on the spot the moment we pick up your vehicle.' },
]

export default function AppraisalSection() {
  return (
    <section id="appraisal" aria-labelledby="appraisal-heading" className="section" style={{ background: 'var(--color-paper)' }}>
      <div className="wrap">
        <RevealSection className="section-head center">
          <h2 id="appraisal-heading" className="h2">
            What is your <span className="accent">car worth?</span>
          </h2>
          <p className="lead">Fill out the form and our team will deliver a real, guaranteed offer, typically within minutes.</p>
        </RevealSection>

        <div className="appraisal-grid">
          <div>
            <div className="trust">
              {trustItems.map((item) => (
                <div key={item.title} className="trust-item">
                  <span className="icon-chip"><Icon name={item.icon} /></span>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="support">
              <p>Have questions? We&rsquo;re here 24/7.</p>
              <a href="mailto:support@sellyourauto.ca">support@sellyourauto.ca</a>
              <span style={{ color: 'rgba(255,255,255,0.35)', padding: '0 10px' }}>|</span>
              <a href="tel:18007355288">1-800-SELL-AUTO</a>
            </div>
          </div>

          <div className="form-card">
            <VehicleForm />
          </div>
        </div>
      </div>
    </section>
  )
}
