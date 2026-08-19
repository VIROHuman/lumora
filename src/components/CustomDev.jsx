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
              <p className="kicker kicker-aqua">Custom software development</p>
              <h2 className="on-dark">
                Your workflow isn't off-the-shelf. Your software shouldn't be either.
              </h2>
              <p className="dev-lede">
                Beyond our product suite, we design and build custom platforms for NDIS
                businesses and beyond — portals, integrations, automation and mobile apps —
                delivered by a local team that already understands the sector's rules.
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
              <Link className="btn btn-outline btn-dev" to="/custom-software">Explore custom development</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
