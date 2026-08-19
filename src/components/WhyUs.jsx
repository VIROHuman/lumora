import { Link } from 'react-router-dom'
import { BENEFITS } from '../data/site.js'

/** Home-page teaser. The full story lives on /why-us. */
export default function WhyUs() {
  return (
    <section id="why" className="why">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <p className="kicker">Why teams choose us</p>
          <h2>Technology with lived understanding of the sector</h2>
          <p>
            Behind every invoice is a participant waiting on a support, and a provider waiting
            on payment. We build with that in mind.
          </p>
        </div>
        <div className="benefit-grid">
          {BENEFITS.map((b, i) => (
            <div className={`benefit ${i === 0 ? 'benefit-feature' : ''}`} key={b.title} data-reveal>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>
        <div className="sec-more" data-reveal>
          <Link className="link" to="/why-us">Our story and values →</Link>
        </div>
      </div>
    </section>
  )
}
