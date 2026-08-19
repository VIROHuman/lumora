import { Link } from 'react-router-dom'
import ValidationConsole from './ValidationConsole.jsx'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow">Intelligent · Integrated · Impactful</span>
          <h1>
            Software that speaks fluent <span className="grad">NDIS</span> — and everything else your business runs on
          </h1>
          <p className="lede">
            We're a Western Australian software and IT services company. Our roots are in NDIS
            technology for plan managers, providers and support coordinators — and from there we
            build out into DevOps, cloud migration, AI solutions and enterprise application
            development for organisations across the sector and beyond.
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
