import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BRAND, NAV_LINKS } from '../data/site.js'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="wrap nav">
        <Link className="logo" to="/">
          <img className="logo-mark" src={BRAND.logoMark} alt="" />
          {BRAND.name}
        </Link>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-right">
          <Link className="btn btn-primary btn-sm" to="/contact">Book a demo</Link>
          <button
            className="burger"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
