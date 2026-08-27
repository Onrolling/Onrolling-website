import { useRef, useState } from 'react'
import gsap from 'gsap'
import { BUDGET_RANGES, HOUSE } from '../data/content'
import useReveal from '../hooks/useReveal'

/* Set VITE_CONTACT_ENDPOINT in .env to point this at a real inbox. */
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT
const SECRET = import.meta.env.VITE_FORMS_SECRET || ''

/* `hp_check` is a honeypot — hidden from people, catnip to bots. The endpoint
   discards any submission that fills it.
   Deliberately NOT named company/organisation/address: browser autofill
   recognises those and will fill a hidden field, flagging a real person. */
const EMPTY_FORM = {
  name: '', brand: '', phone: '', email: '', budget: '', details: '', hp_check: '',
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [state, setState] = useState('idle') // idle | sending | sent | error
  const [message, setMessage] = useState('')
  const stripesRef = useRef(null)
  const flashRef = useRef(null)
  const titleRef = useReveal()

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const playClapper = () => {
    // the original shipped this ::after rule at opacity 0 and never fired it
    const stripes = stripesRef.current
    if (stripes) {
      stripes.classList.add('snap')
      setTimeout(() => stripes.classList.remove('snap'), 450)
    }
    if (flashRef.current) {
      gsap
        .timeline()
        .to(flashRef.current, { opacity: 1, duration: 0.06 })
        .to(flashRef.current, { opacity: 0, duration: 0.4, delay: 0.05 })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setState('sending')
    setMessage('ENCODING TRANSMISSION...')
    playClapper()

    if (!ENDPOINT) {
      // Fail loudly rather than telling a visitor we received something we did not.
      console.error(
        '[contact] VITE_CONTACT_ENDPOINT is not set — this submission was not delivered.',
        form,
      )
      setState('error')
      setMessage('⚠ NO ENDPOINT CONFIGURED — SET VITE_CONTACT_ENDPOINT')
      return
    }

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        /* text/plain keeps this a CORS "simple request". Apps Script never
           answers a preflight OPTIONS, so application/json fails outright —
           the body is still parsed as JSON at the other end. */
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          ...form,
          formType: 'contact',
          secret: SECRET,
          source: window.location.href,
        }),
      })
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)

      /* Apps Script answers 200 with {ok:false} on a rejected submission, so
         the status code alone is not proof it landed. */
      const data = await res.json().catch(() => null)
      if (!data || !data.ok) throw new Error(data?.error || 'Rejected by endpoint')

      setState('sent')
      setMessage("✓ SCENE LOGGED — WE'LL BE IN TOUCH WITHIN 24HRS.")
      setForm(EMPTY_FORM)
    } catch (err) {
      console.error('[contact] submission failed', err)
      setState('error')
      setMessage('✕ TRANSMISSION FAILED — EMAIL US AT HELLO@ONROLLING.STUDIO')
    }
  }

  return (
    <section id="contact">
      <div className="section-inner">
        <div className="section-tag eyebrow">ROLL CAMERA</div>
        <h2 className="section-title reveal" ref={titleRef}>Contact</h2>
        <div className="clapper">
          <div className="clapper-stripes" ref={stripesRef} aria-hidden="true" />
          <form className="clapper-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="cf-name">Name</label>
                <input id="cf-name" name="name" type="text" required placeholder="Your name"
                  autoComplete="name" value={form.name} onChange={update('name')} />
              </div>
              <div className="field">
                <label htmlFor="cf-brand">Brand</label>
                <input id="cf-brand" name="brand" type="text" required placeholder="Company / brand"
                  autoComplete="organization" value={form.brand} onChange={update('brand')} />
              </div>
              <div className="field">
                <label htmlFor="cf-phone">Phone</label>
                <input id="cf-phone" name="phone" type="tel" required placeholder="+91"
                  autoComplete="tel" value={form.phone} onChange={update('phone')} />
              </div>
              <div className="field">
                <label htmlFor="cf-email">Email</label>
                <input id="cf-email" name="email" type="email" required placeholder="you@brand.com"
                  autoComplete="email" value={form.email} onChange={update('email')} />
              </div>
              <div className="field full">
                <label htmlFor="cf-budget">Budget</label>
                <select id="cf-budget" name="budget" required value={form.budget} onChange={update('budget')}>
                  <option value="">Select a range</option>
                  {BUDGET_RANGES.map((range) => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </div>
              <div className="field full">
                <label htmlFor="cf-details">Project Details</label>
                <textarea id="cf-details" name="details" required placeholder="What are we shooting?"
                  value={form.details} onChange={update('details')} />
              </div>
            </div>
            <div className="submit-row">
              <button type="submit" id="record-submit" disabled={state === 'sending'}>
                <span className="dot" aria-hidden="true" />
                {state === 'sending' ? 'RECORDING...' : 'START RECORDING'}
              </button>
              <span className={`form-status${state === 'error' ? ' error' : ''}`} role="status" aria-live="polite">
                {message}
              </span>
            </div>

            <div className="hp-field" aria-hidden="true">
              <input id="cf-hp" name="hp_check" type="text" tabIndex={-1}
                autoComplete="off" value={form.hp_check} onChange={update('hp_check')} />
            </div>

            <div className="contact-direct">
              <span>Prefer to talk?</span>
              {HOUSE.phones.map(({ display, href }) => (
                <a key={href} href={`tel:${href}`}>{display}</a>
              ))}
            </div>
          </form>
        </div>
      </div>
      <div id="flash" ref={flashRef} aria-hidden="true" />
    </section>
  )
}
