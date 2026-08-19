import { Link } from 'react-router-dom'
import { BRAND, PRODUCT_GROUPS } from '../data/site.js'

export default function Footer() {
  const products = PRODUCT_GROUPS.flatMap((g) => g.items)

  return (
    <footer className="footer">
      <div className="wrap">
        <p className="ack">
          {BRAND.name} acknowledges the Traditional Custodians of the lands on which we work and
          live, and pays respect to Elders past and present. We are committed to building
          technology that is accessible to all Australians.
        </p>
        <div className="foot-grid">
          <div>
            <Link className="logo" to="/">
              <span className="logo-mark">{BRAND.initial}</span>
              {BRAND.name}
            </Link>
            <p className="foot-blurb">{BRAND.tagline}</p>
          </div>
          <div>
            <h4>Products</h4>
            <ul>
              {products.map((p) => (
                <li key={p.slug}>
                  <Link to={`/products#${p.slug}`}>{p.name.replace('NDIS ', '')}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/why-us">Why us</Link></li>
              <li><Link to="/custom-software">Custom development</Link></li>
              <li><Link to="/updates">Updates</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
              <li><a href={BRAND.phoneHref}>{BRAND.phone}</a></li>
              <li>{BRAND.abn}</li>
            </ul>
          </div>
        </div>
        <div className="foot-note">
          <span>© {new Date().getFullYear()} {BRAND.legalName}. All rights reserved.</span>
          <span>{BRAND.name} is an independent software company and is not affiliated with the NDIA.</span>
        </div>
      </div>
    </footer>
  )
}
