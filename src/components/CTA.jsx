import { Link } from 'react-router-dom'
import { BRAND } from '../data/site.js'

export default function CTA() {
  return (
    <section id="contact-cta">
      <div className="wrap">
        <div className="cta" data-reveal>
          <h2 className="on-dark">See the suite with your own invoices</h2>
          <p>
            Book a 30-minute demo and bring a real invoice or plan budget — we'll run it
            through the tools live, no slideware.
          </p>
          <div className="cta-actions">
            <Link className="btn btn-light" to="/contact">Book a demo</Link>
            <a className="btn btn-outline" href={BRAND.phoneHref}>Call {BRAND.phone}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
