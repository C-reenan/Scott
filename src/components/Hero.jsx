import { motion } from 'framer-motion'
import { Phone, ShieldCheck, Star, Clock } from 'lucide-react'
import SmartImage from './SmartImage.jsx'

const PHONE_DISPLAY = '07853 397991'
const PHONE_TEL = '+447853397991'

const BADGES = [
  { icon: Clock, label: '15+ Years Experience' },
  { icon: Star, label: '5-Star Rated Locally' },
  { icon: ShieldCheck, label: 'Fully Insured' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-navy-950 pt-24">
      <div className="absolute inset-0">
        <SmartImage
          src="/images/hero.jpg"
          alt="Freshly pressure washed home exterior"
          label="Hero photo: public/images/hero.jpg"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/80 to-navy-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/40 to-transparent" />
      </div>

      {/* Water ripple accents */}
      <div className="pointer-events-none absolute -right-10 top-1/3 hidden md:block">
        <span className="absolute h-24 w-24 rounded-full border border-aqua-400/40 animate-ripple" />
        <span className="absolute h-24 w-24 rounded-full border border-aqua-400/40 animate-ripple [animation-delay:1s]" />
      </div>
      <div className="pointer-events-none absolute right-24 top-24 hidden md:flex flex-col gap-3">
        <span className="h-2 w-2 rounded-full bg-aqua-400 animate-drip" />
        <span className="h-1.5 w-1.5 rounded-full bg-aqua-400/70 animate-drip [animation-delay:0.4s]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 py-20">
        <div className="max-w-2xl">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-aqua-500/10 px-4 py-1.5 text-sm font-semibold text-aqua-400 ring-1 ring-aqua-400/30"
          >
            Serving Acocks Green &amp; Birmingham (B27)
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl"
          >
            Bring Back the Curb Appeal Your Home Deserves
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-xl text-lg text-mist-100/80"
          >
            Family-owned pressure washing &amp; soft washing — driveways, roofs, screen
            enclosures, and full house exteriors, done reliably and affordably by Richard
            Walton and the team.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#quote"
              className="rounded-full bg-aqua-500 px-8 py-4 text-center text-base font-semibold text-navy-950 shadow-lg shadow-aqua-500/30 transition hover:-translate-y-0.5 hover:bg-aqua-400 hover:shadow-aqua-400/40"
            >
              Get My Free Quote
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition hover:border-aqua-400 hover:text-aqua-400"
            >
              <Phone className="h-5 w-5" />
              Call {PHONE_DISPLAY}
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-4"
          >
            {BADGES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm font-medium text-mist-100/85">
                <Icon className="h-5 w-5 text-aqua-400" />
                {label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-9 w-5 rounded-full border-2 border-white/40 p-1"
        >
          <div className="h-1.5 w-1.5 rounded-full bg-aqua-400" />
        </motion.div>
      </motion.div>
    </section>
  )
}
