import Icon from '@/components/Icon'

interface FooterProps {
  tagline: string
  copyright: string
  disclaimer: string
}

const navLinks = [
  { href: '#about', label: 'About Us' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#values', label: 'Why Choose Us' },
  { href: '#testimonials', label: 'Customer Reviews' },
  { href: '#appraisal', label: 'Get a Free Offer' },
]

const vehicleTypes = ['Cars & Sedans', 'SUVs & Crossovers', 'Trucks & Pickups', 'Luxury & Exotic', 'Electric Vehicles', 'Non-Running Vehicles']

export default function Footer({ tagline, copyright, disclaimer }: FooterProps) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-cta">
          <h2 className="h2">Ready to sell <span className="accent">your car?</span></h2>
          <a href="#appraisal" className="btn btn-primary">Get My Free Offer <Icon name="arrow" size={18} stroke={2.2} /></a>
        </div>

        <div className="footer-grid">
          <div>
            <a href="#hero" className="footer-logo" aria-label="SellYourAuto.ca home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="SellYourAuto.ca" />
            </a>
            <p style={{ marginTop: 18, fontSize: 15, maxWidth: 260 }}>{tagline}</p>
          </div>

          <div>
            <h3>Navigate</h3>
            <ul>{navLinks.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          </div>

          <div>
            <h3>We Buy</h3>
            <ul>{vehicleTypes.map((v) => <li key={v}>{v}</li>)}</ul>
          </div>

          <div>
            <h3>Contact</h3>
            <ul>
              <li><a href="mailto:support@sellyourauto.ca">support@sellyourauto.ca</a></li>
              <li><a href="tel:18007355288">1-800-SELL-AUTO</a></li>
              <li>Available 24/7</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{copyright}</p>
          <p>{disclaimer}</p>
        </div>
      </div>
    </footer>
  )
}
