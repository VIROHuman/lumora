import { Link } from 'react-router-dom'
import { NEWS } from '../data/site.js'

/** Home-page teaser: latest three updates. Full list lives on /updates. */
export default function News() {
  return (
    <section id="news" className="news">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <p className="kicker">Latest updates</p>
          <h2>Keeping pace with the NDIS, so you don't have to</h2>
        </div>
        <div className="news-grid">
          {NEWS.slice(0, 3).map((n) => (
            <article className="news-card" key={n.title} data-reveal>
              <span className="tag">{n.tag}</span>
              <h3>{n.title}</h3>
              <p>{n.desc}</p>
              <Link className="link" to="/updates">Read more →</Link>
            </article>
          ))}
        </div>
        <div className="sec-more" data-reveal>
          <Link className="link" to="/updates">All updates →</Link>
        </div>
      </div>
    </section>
  )
}
