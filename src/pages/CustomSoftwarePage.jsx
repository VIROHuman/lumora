import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Process from '../components/Process.jsx'
import { DEV_SERVICES_DETAIL, ENGAGEMENT_MODELS, TECH_STACK } from '../data/site.js'
import useReveal from '../hooks/useReveal.js'

export default function CustomSoftwarePage() {
  useReveal()
  return (
    <main>
      <PageHero
        eyebrow="IT services & custom development"
        title="Your workflow isn't off-the-shelf. Your software shouldn't be either."
        lede="We're a Western Australian IT services company. Beyond our NDIS product suite, we design and build DevOps pipelines, web and mobile applications, cloud migrations, plugins, AI solutions, tax technology and enterprise platforms — delivered by a local team."
      >
        <div className="hero-ctas">
          <Link className="btn btn-primary" to="/contact">Start a conversation</Link>
        </div>
      </PageHero>

      {/* Services */}
      <section>
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <p className="kicker">What we build</p>
            <h2>Full-spectrum IT services</h2>
          </div>
          <div className="services-grid">
            {DEV_SERVICES_DETAIL.map((s) => (
              <article className="card" key={s.title} data-reveal>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="why">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <p className="kicker">Ways to work with us</p>
            <h2>Pick the shape that fits</h2>
          </div>
          <div className="models-grid">
            {ENGAGEMENT_MODELS.map((m) => (
              <div className="model" key={m.title} data-reveal>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
                <span className="model-fit">{m.fit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack + compliance */}
      <section>
        <div className="wrap">
          <div className="dev" data-reveal>
            <div className="dev-inner">
              <div>
                <p className="kicker kicker-aqua">How we build</p>
                <h2 className="on-dark">Modern stack, sector-grade compliance</h2>
                <p className="dev-lede">
                  Everything ships with Australian data residency, role-based access control and
                  an audit trail — because in this sector, compliance isn't a feature, it's the floor.
                </p>
              </div>
              <div className="stack" style={{ alignContent: 'center' }}>
                {TECH_STACK.map((c) => (
                  <span className="chip" key={c}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Process />

      {/* Page CTA */}
      <section>
        <div className="wrap">
          <div className="cta" data-reveal>
            <h2 className="on-dark">Tell us what's slowing your team down</h2>
            <p>
              Bring the spreadsheet, the inbox, or the process that hurts. The first conversation
              is free, and you'll leave with an honest read on what's worth building.
            </p>
            <div className="cta-actions">
              <Link className="btn btn-light" to="/contact">Start a conversation</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
