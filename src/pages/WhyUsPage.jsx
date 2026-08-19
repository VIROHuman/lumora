import PageHero from '../components/PageHero.jsx'
import StatsBand from '../components/StatsBand.jsx'
import CTA from '../components/CTA.jsx'
import { BENEFITS, STORY, VALUES } from '../data/site.js'
import useReveal from '../hooks/useReveal.js'

export default function WhyUsPage() {
  useReveal()
  return (
    <main>
      <PageHero
        eyebrow="Why us"
        title="Technology with lived understanding of the sector"
        lede="Behind every invoice is a participant waiting on a support, and a provider waiting on payment. Everything we build starts from that."
      />

      <StatsBand />

      {/* Our story */}
      <section>
        <div className="wrap story-grid">
          <div className="sec-head" data-reveal style={{ marginBottom: 0 }}>
            <p className="kicker">Our story</p>
            <h2>Built because the admin was breaking people, not budgets</h2>
          </div>
          <div className="story-copy" data-reveal>
            {STORY.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="why">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <p className="kicker">What that means for you</p>
            <h2>Four promises we build to</h2>
          </div>
          <div className="benefit-grid">
            {BENEFITS.map((b, i) => (
              <div className={`benefit ${i === 0 ? 'benefit-feature' : ''}`} key={b.title} data-reveal>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section>
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <p className="kicker">Our values</p>
            <h2>The standards behind the software</h2>
          </div>
          <div className="values-grid">
            {VALUES.map((v) => (
              <div className="value" key={v.title} data-reveal>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  )
}
