import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import { NEWS } from '../data/site.js'
import useReveal from '../hooks/useReveal.js'

const ALL = 'All'

export default function UpdatesPage() {
  useReveal()
  const tags = [ALL, ...new Set(NEWS.map((n) => n.tag))]
  const [active, setActive] = useState(ALL)
  const shown = active === ALL ? NEWS : NEWS.filter((n) => n.tag === active)

  return (
    <main>
      <PageHero
        eyebrow="Updates"
        title="Keeping pace with the NDIS, so you don't have to"
        lede="Product releases, pricing changes and plain-language guides — everything that changes in the scheme, and what we've done about it."
      >
        <div className="pill-row" role="tablist" aria-label="Filter updates by category">
          {tags.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={active === t}
              className={`pill pill-btn ${active === t ? 'pill-active' : ''}`}
              onClick={() => setActive(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </PageHero>

      <section style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="news-grid news-grid-page">
            {shown.map((n) => (
              <article className="news-card" key={n.title} data-reveal>
                <div className="news-meta">
                  <span className="tag">{n.tag}</span>
                  <span className="news-date">{n.date}</span>
                </div>
                <h3>{n.title}</h3>
                <p>{n.desc}</p>
              </article>
            ))}
          </div>

          <div className="subscribe" data-reveal>
            <div>
              <h2>Never miss a pricing change</h2>
              <p>
                One email when something changes in the scheme that affects your claims —
                no newsletters, no noise.
              </p>
            </div>
            <Link className="btn btn-primary" to="/contact">Get notified</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
