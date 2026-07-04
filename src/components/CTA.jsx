import { motion } from 'framer-motion'
import { Phone, Quote } from 'lucide-react'

const PHONE_DISPLAY = '07853 397991'
const PHONE_TEL = '+447853397991'

const TESTIMONIALS = [
  {
    quote: 'Reliable and affordable — quick, responsive, and very thorough work every time.',
    name: 'Neighbour in Acocks Green',
  },
  {
    quote: 'Honest, always on time, flexible, and professional. Exactly who you want working on your home.',
    name: 'Neighbour in Solihull',
  },
  {
    quote: "We've used Walton's multiple times a year and it's always the same great result.",
    name: 'Repeat Customer',
  },
]

export default function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden bg-navy-950 py-24">
      <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full border border-aqua-400/20 animate-ripple" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full border border-aqua-400/10 animate-ripple [animation-delay:1.5s]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-aqua-400">
            What Neighbours Say
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Trusted Across the Neighborhood
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.12 }}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {TESTIMONIALS.map(({ quote, name }) => (
            <motion.div
              key={name}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="rounded-2xl border border-white/10 bg-navy-900/60 p-7"
            >
              <Quote className="h-6 w-6 text-aqua-400" />
              <p className="mt-4 text-mist-100/90">{quote}</p>
              <p className="mt-5 text-sm font-semibold text-aqua-400">{name}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mt-20 flex flex-col items-center justify-between gap-8 rounded-3xl bg-gradient-to-r from-navy-900 to-navy-800 p-10 text-center sm:p-14 md:flex-row md:text-left"
        >
          <div>
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Ready for a Cleaner Home?
            </h3>
            <p className="mt-2 max-w-md text-mist-100/75">
              Get a free, no-obligation quote today — most jobs booked within the week.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#quote"
              className="rounded-full bg-aqua-500 px-8 py-4 text-center text-base font-semibold text-navy-950 shadow-lg shadow-aqua-500/30 transition hover:-translate-y-0.5 hover:bg-aqua-400"
            >
              Get My Free Quote
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition hover:border-aqua-400 hover:text-aqua-400"
            >
              <Phone className="h-5 w-5" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
