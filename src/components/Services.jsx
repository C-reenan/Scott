import { motion } from 'framer-motion'
import { Home, Triangle, Car, Footprints, Grid3x3, Sparkles, Droplets } from 'lucide-react'

const SERVICES = [
  {
    icon: Home,
    title: 'House Washing',
    desc: 'Gentle soft-wash exterior cleaning that lifts dirt, mold, and mildew without damaging siding or paint.',
  },
  {
    icon: Triangle,
    title: 'Roof Cleaning',
    desc: 'Safe, low-pressure roof washing that removes black streaks and algae — restoring curb appeal fast.',
  },
  {
    icon: Car,
    title: 'Driveway Washing',
    desc: 'Blast away oil stains, grime, and buildup from driveways and walkways for a like-new finish.',
  },
  {
    icon: Footprints,
    title: 'Patios & Sidewalks',
    desc: 'Reclaim outdoor living spaces with a deep clean that makes patios and walkways safe and inviting again.',
  },
  {
    icon: Grid3x3,
    title: 'Screen Enclosures',
    desc: 'Specialized cleaning for pool cages and screen enclosures that clears away dirt without tearing the mesh.',
  },
  {
    icon: Sparkles,
    title: 'Rust Removal',
    desc: 'Targeted treatment to lift stubborn rust stains from concrete, stucco, and exterior surfaces.',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Services() {
  return (
    <section id="services" className="relative bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-aqua-600">
            <Droplets className="h-4 w-4" />
            What We Do
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy-950 sm:text-4xl">
            Exterior Cleaning Services
          </h2>
          <p className="mt-4 text-lg text-navy-800/70">
            From roof to driveway, we handle every exterior surface with the care and
            attention to detail your home deserves.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={item}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="group rounded-2xl border border-mist-200 bg-mist-50 p-8 shadow-sm transition-shadow hover:shadow-xl hover:shadow-navy-950/5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy-950 text-aqua-400 transition-colors group-hover:bg-aqua-500 group-hover:text-navy-950">
                <Icon className="h-7 w-7" strokeWidth={1.75} />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-navy-950">
                {title}
              </h3>
              <p className="mt-2 text-navy-800/70">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
