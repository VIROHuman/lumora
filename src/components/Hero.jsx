import { Link } from 'react-router-dom'
import ValidationConsole from './ValidationConsole.jsx'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow">NDIS software · Built in Australia</span>
          <h1>
            Software that speaks fluent <span className="grad">NDIS</span>
          </h1>
          <p className="lede">
            We're an Australian software studio building the tools plan managers, providers and
            support coordinators rely on every day — from invoice processing to budget health,
            all aligned to the current NDIS Pricing Arrangements.
          </p>
          <div className="hero-ctas">
            <Link className="btn btn-primary" to="/products">Explore the suite</Link>
            <Link className="btn btn-ghost" to="/custom-software">Custom development</Link>
          </div>
        </div>
        <ValidationConsole />
      </div>
    </section>
  )
}
