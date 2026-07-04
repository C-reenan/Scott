import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import SmartImage from './SmartImage.jsx'

const PHOTOS = [
  { file: 'gallery-1.jpg', caption: 'Driveway Wash — Before & After' },
  { file: 'gallery-2.jpg', caption: 'Full House Soft Wash' },
  { file: 'gallery-3.jpg', caption: 'Roof Cleaning' },
  { file: 'gallery-4.jpg', caption: 'Screen Enclosure Cleaning' },
  { file: 'gallery-5.jpg', caption: 'Patio & Walkway Refresh' },
  { file: 'gallery-6.jpg', caption: 'Rust Stain Removal' },
]

const item = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Gallery() {
  return (
    <section id="gallery" className="bg-mist-100 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-aqua-600">
            <Camera className="h-4 w-4" />
            Recent Work
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy-950 sm:text-4xl">
            See the Difference
          </h2>
          <p className="mt-4 text-lg text-navy-800/70">
            A look at real results from jobs around Acocks Green &amp; Birmingham.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.08 }}
          className="mt-16 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3"
        >
          {PHOTOS.map(({ file, caption }) => (
            <motion.div
              key={file}
              variants={item}
              className="group relative aspect-square overflow-hidden rounded-2xl bg-navy-900"
            >
              <SmartImage
                src={`/images/${file}`}
                alt={caption}
                label={`Photo: public/images/${file}`}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100">
                <motion.p
                  initial={{ y: 12, opacity: 0.7 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  className="p-4 text-sm font-semibold text-white sm:text-base"
                >
                  {caption}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
