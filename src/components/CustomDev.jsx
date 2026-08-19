import { Link } from 'react-router-dom'
import { DEV_SERVICES, TECH_STACK } from '../data/site.js'

/** Home-page teaser. Full detail lives on /custom-software. */
export default function CustomDev() {
  return (
    <section id="custom">
      <div className="wrap">
        <div className="dev" data-reveal>
          <div className="dev-inner">
            <div>
              <p className="kicker kicker-aqua">IT services & custom development</p>
              <h2 className="on-dark">
                Your workflow isn't off-the-shelf. Your software shouldn't be either.
              </h2>
              <p className="dev-lede">
                Beyond our NDIS product suite, we're a full-service Western Australian IT
                partner — DevOps, web and mobile development, cloud migration, AI solutions, tax
                technology and enterprise applications, delivered by a local team.
              </p>
              <ul className="dev-list">
                {DEV_SERVICES.map(([title, desc]) => (
                  <li key={title}>
                    <span className="tick">✓</span>
                    <div>
                      <b>{title}</b>
                      <span>{desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="kicker kicker-aqua">How we build</p>
              <div className="stack">
                {TECH_STACK.map((c) => (
                  <span className="chip" key={c}>{c}</span>
                ))}
              </div>
              <p className="dev-note">
                Everything ships with Australian data residency, role-based access control and
                an audit trail — because in this sector, compliance isn't a feature, it's the floor.
              </p>
              <Link className="btn btn-outline btn-dev" to="/custom-software">Explore our services</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
