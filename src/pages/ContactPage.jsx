import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import { BRAND, CONTACT_REASONS, FAQS } from '../data/site.js'
import useReveal from '../hooks/useReveal.js'

export default function ContactPage() {
  useReveal()
  const [form, setForm] = useState({
    name: '',
    email: '',
    organisation: '',
    reason: CONTACT_REASONS[0],
    message: '',
  })
  const [sent, setSent] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  /* Default behaviour: opens the user's mail client pre-filled.
     To submit to a backend instead, replace the body of handleSubmit
     with a fetch() to your API or a service like Formspree. */
  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return
    const subject = encodeURIComponent(`[Website] ${form.reason} — ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nOrganisation: ${form.organisation}\nReason: ${form.reason}\n\n${form.message}`,
    )
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Talk to a human who knows the NDIS"
        lede="Demos, custom development, support or partnerships — tell us what you need and we'll come back within one business day."
      />

      <section style={{ paddingTop: 24 }}>
        <div className="wrap contact-grid">
          {/* Form */}
          <div className="contact-form" data-reveal>
            {sent ? (
              <div className="form-sent" role="status">
                <h3>Almost there</h3>
                <p>
                  Your email draft has opened in your mail app — hit send and we'll reply within
                  one business day. If nothing opened, email us directly at{' '}
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
                </p>
                <button className="btn btn-ghost" onClick={() => setSent(false)}>
                  Write another message
                </button>
              </div>
            ) : (
              <>
                <div className="field">
                  <label htmlFor="cf-name">Your name</label>
                  <input id="cf-name" type="text" value={form.name} onChange={update('name')} autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="cf-email">Email</label>
                  <input id="cf-email" type="email" value={form.email} onChange={update('email')} autoComplete="email" />
                </div>
                <div className="field">
                  <label htmlFor="cf-org">Organisation <span className="optional">(optional)</span></label>
                  <input id="cf-org" type="text" value={form.organisation} onChange={update('organisation')} autoComplete="organization" />
                </div>
                <div className="field">
                  <label htmlFor="cf-reason">What's this about?</label>
                  <select id="cf-reason" value={form.reason} onChange={update('reason')}>
                    {CONTACT_REASONS.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="cf-message">Message</label>
                  <textarea id="cf-message" rows="5" value={form.message} onChange={update('message')} />
                </div>
                <button
                  className="btn btn-primary"
                  onClick={handleSubmit}
                  disabled={!form.name || !form.email || !form.message}
                >
                  Send message
                </button>
              </>
            )}
          </div>

          {/* Direct details */}
          <aside className="contact-aside" data-reveal>
            <div className="contact-card">
              <h3>Reach us directly</h3>
              <ul className="contact-list">
                <li>
                  <span className="contact-label">Email</span>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </li>
                <li>
                  <span className="contact-label">Phone</span>
                  <a href={BRAND.phoneHref}>{BRAND.phone}</a>
                </li>
                <li>
                  <span className="contact-label">Postal address</span>
                  <span>{BRAND.address}</span>
                </li>
                <li>
                  <span className="contact-label">ABN</span>
                  <span>{BRAND.abn}</span>
                </li>
              </ul>
            </div>
            <div className="contact-card contact-card-accent">
              <h3>Booking a demo?</h3>
              <p>
                Bring a real invoice or plan budget. We'll run it through the tools live in the
                first ten minutes — no slideware.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQs */}
      <section className="why">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <p className="kicker">Common questions</p>
            <h2>Asked before you ask</h2>
          </div>
          <div className="faq-grid">
            {FAQS.map((f) => (
              <div className="faq" key={f.q} data-reveal>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
