import { STEPS } from '../data/site.js'

export default function Process() {
  return (
    <section id="process">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <p className="kicker">How we work</p>
          <h2>From first conversation to supported product</h2>
        </div>
        <div className="steps">
          {STEPS.map((s, i) => (
            <div className="step" key={s.title} data-reveal>
              <span className="step-num">{`0${i + 1}`}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
