import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle2, AlertTriangle, Phone, Clock, ShieldCheck } from 'lucide-react'

/* ------------------------------------------------------------------ */
/*  MAKE.COM AUTOMATION                                                */
/*  Paste your Make.com "Custom Webhook" URL below between the quotes. */
/*  That's it — the form will POST every submission there as JSON      */
/*  the moment you save this file. Leave it blank to keep the form in  */
/*  preview mode (it'll show a friendly notice instead of submitting). */
/* ------------------------------------------------------------------ */
const YOUR_MAKE_URL = 'https://hook.eu1.make.com/7qb4o6qh6xfym7vj8qxu4wu7oiw91r4c'
/* ------------------------------------------------------------------ */

const SERVICES = [
  'House Washing (Soft Wash)',
  'Roof Cleaning',
  'Driveway / Walkway',
  'Patio',
  'Screen Enclosure',
  'Rust Removal',
  'Multiple Services / Not Sure',
]

const INITIAL_STATE = {
  name: '',
  phone: '',
  email: '',
  address: '',
  service: SERVICES[0],
  details: '',
}

const PHONE_DISPLAY = '07853 397991'
const PHONE_TEL = '+447853397991'

export default function QuoteForm() {
  const [formData, setFormData] = useState(INITIAL_STATE)
  const [status, setStatus] = useState('idle') // idle | loading | success | error | missing-url

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (!YOUR_MAKE_URL) {
      setStatus('missing-url')
      return
    }

    setStatus('loading')
    try {
      const res = await fetch(YOUR_MAKE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          submittedAt: new Date().toISOString(),
          source: "Walton's Exterior Cleaning Website",
        }),
      })
      if (!res.ok) throw new Error(`Webhook responded with ${res.status}`)
      setStatus('success')
      setFormData(INITIAL_STATE)
    } catch (err) {
      console.error('Quote form submission failed:', err)
      setStatus('error')
    }
  }

  return (
    <section id="quote" className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-aqua-600">
            Get Started
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy-950 sm:text-4xl">
            Request Your Free Quote
          </h2>
          <p className="mt-4 text-lg text-navy-800/70">
            Tell us a bit about your property and what you'd like cleaned. We'll get back
            to you fast with pricing — no pressure, no obligation.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-aqua-400">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-navy-950">Fast Response</p>
                <p className="text-sm text-navy-800/70">Most quote requests answered same day.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-aqua-400">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-navy-950">Fully Insured</p>
                <p className="text-sm text-navy-800/70">Work you can trust, backed by 15+ years of experience.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-aqua-400">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-navy-950">Prefer to Call?</p>
                <a href={`tel:${PHONE_TEL}`} className="text-sm font-medium text-aqua-600 hover:underline">
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="rounded-3xl border border-mist-200 bg-mist-50 p-7 shadow-xl shadow-navy-950/5 sm:p-10"
        >
          {status === 'missing-url' && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-semibold">Automation not connected yet</p>
                <p className="mt-1">
                  Open{' '}
                  <code className="rounded bg-amber-100 px-1 py-0.5">
                    src/components/QuoteForm.jsx
                  </code>{' '}
                  and paste your Make.com webhook URL into the{' '}
                  <code className="rounded bg-amber-100 px-1 py-0.5">YOUR_MAKE_URL</code> constant
                  near the top of the file. Submissions will start sending automatically.
                </p>
              </div>
            </div>
          )}

          {status === 'success' && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-semibold">Request sent!</p>
                <p className="mt-1">
                  Thanks — we'll be in touch shortly with your free quote.
                </p>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-semibold">Something went wrong</p>
                <p className="mt-1">
                  Please try again, or call us directly at{' '}
                  <a href={`tel:${PHONE_TEL}`} className="font-semibold underline">
                    {PHONE_DISPLAY}
                  </a>
                  .
                </p>
              </div>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full Name" htmlFor="name">
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Smith"
                className={inputClass}
              />
            </Field>

            <Field label="Phone Number" htmlFor="phone">
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="07123 456789"
                className={inputClass}
              />
            </Field>

            <Field label="Email" htmlFor="email" className="sm:col-span-2">
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@email.com"
                className={inputClass}
              />
            </Field>

            <Field label="Property Address" htmlFor="address" className="sm:col-span-2">
              <input
                id="address"
                name="address"
                type="text"
                required
                value={formData.address}
                onChange={handleChange}
                placeholder="12 Fox Hollies Road, Acocks Green, Birmingham B27"
                className={inputClass}
              />
            </Field>

            <Field label="Service Needed" htmlFor="service" className="sm:col-span-2">
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={inputClass}
              >
                {SERVICES.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Additional Details" htmlFor="details" className="sm:col-span-2">
              <textarea
                id="details"
                name="details"
                rows={4}
                value={formData.details}
                onChange={handleChange}
                placeholder="Tell us about your property or anything specific you'd like cleaned..."
                className={`${inputClass} resize-none`}
              />
            </Field>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-navy-950 px-8 py-4 text-base font-semibold text-white transition hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'loading' ? (
              'Sending...'
            ) : (
              <>
                <Send className="h-4 w-4" />
                Get My Free Quote
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  )
}

const inputClass =
  'w-full rounded-xl border border-mist-200 bg-white px-4 py-3 text-navy-950 placeholder:text-navy-800/40 outline-none transition focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20'

function Field({ label, htmlFor, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-navy-950">
        {label}
      </label>
      {children}
    </div>
  )
}
