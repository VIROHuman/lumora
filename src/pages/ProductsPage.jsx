import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'
import CTA from '../components/CTA.jsx'
import { PRODUCT_GROUPS } from '../data/site.js'
import useReveal from '../hooks/useReveal.js'

export default function ProductsPage() {
  useReveal()
  return (
    <main>
      <PageHero
        eyebrow="The product suite"
        title="Six tools, one shared catalogue"
        lede="Every product below runs on the same always-current NDIS support catalogue — so a support item code, a price cap or an MMM loading is the same answer in every tool."
      >
        {/* In-page index */}
        <div className="pill-row">
          {PRODUCT_GROUPS.flatMap((g) => g.items).map((p) => (
            <a className="pill" key={p.slug} href={`#${p.slug}`}>
              {p.name.replace('NDIS ', '')}
            </a>
          ))}
        </div>
      </PageHero>

      {PRODUCT_GROUPS.map((group) => (
        <section className="product-group" key={group.label}>
          <div className="wrap">
            <div className="group-label">{group.label}</div>
            {group.items.map((p, i) => (
              <article
                className={`product-detail ${i % 2 ? 'flip' : ''}`}
                id={p.slug}
                key={p.slug}
                data-reveal
              >
                <div className="product-detail-info">
                  <div className="card-icon"><Icon d={p.icon} /></div>
                  <span className="audience">{p.audience}</span>
                  <h2>{p.name}</h2>
                  <p>{p.desc}</p>
                  <div className="product-actions">
                    <a className="btn btn-primary" href={p.url}>Open the app</a>
                    <Link className="btn btn-ghost" to="/contact">Book a demo</Link>
                  </div>
                </div>
                <ul className="feature-list">
                  {p.features.map((f) => (
                    <li key={f}>
                      <span className="tick tick-light">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ))}

      <CTA />
    </main>
  )
}
