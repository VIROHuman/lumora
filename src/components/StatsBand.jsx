import { STATS } from '../data/site.js'

export default function StatsBand() {
  return (
    <section className="stats-band">
      <div className="wrap stats-grid">
        {STATS.map((s) => (
          <div className="stat" key={s.label} data-reveal>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
