import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { PRODUCT_GROUPS } from '../data/site.js'

/** Home-page product overview. Full detail lives on /products. */
export default function Products() {
  return (
    <section id="products">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <p className="kicker">The product suite</p>
          <h2>Six tools. One job: less admin, cleaner claims.</h2>
          <p>
            Each product does one thing properly — and they share the same up-to-date support
            catalogue underneath, so a price cap is the same answer everywhere.
          </p>
        </div>
        {PRODUCT_GROUPS.map((group) => (
          <div key={group.label}>
            <div className="group-label">{group.label}</div>
            <div className="cards">
              {group.items.map((p) => (
                <article className="card" key={p.slug} data-reveal>
                  <div className="card-icon"><Icon d={p.icon} /></div>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <Link className="link" to={`/products#${p.slug}`}>Learn more →</Link>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
