import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import SmartImage from './SmartImage.jsx'

const PHONE_DISPLAY = '07853 397991'
const PHONE_TEL = '+447853397991'

const LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#quote' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-navy-950/95 shadow-lg shadow-navy-950/20 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-3">
          <SmartImage
            src="/images/logo.jpg"
            alt="Walton's Exterior Home Cleaning logo"
            compact
            className="h-11 w-11 rounded-full object-cover ring-2 ring-aqua-400/60"
          />
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Walton&apos;s <span className="text-aqua-400">Exterior</span> Cleaning
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-mist-100/90 transition hover:text-aqua-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${PHONE_TEL}`}
            className="flex items-center gap-2 text-sm font-semibold text-white transition hover:text-aqua-400"
          >
            <Phone className="h-4 w-4" />
            {PHONE_DISPLAY}
          </a>
          <a
            href="#quote"
            className="rounded-full bg-aqua-500 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-md shadow-aqua-500/30 transition hover:bg-aqua-400 hover:shadow-aqua-400/40"
          >
            Free Quote
          </a>
        </div>

        <button
          type="button"
          className="text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden bg-navy-950/98 backdrop-blur md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 pb-6 pt-2">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-mist-100 transition hover:bg-navy-800 hover:text-aqua-400"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={`tel:${PHONE_TEL}`}
                className="flex items-center gap-2 rounded-lg px-3 py-3 text-base font-semibold text-white"
              >
                <Phone className="h-4 w-4" />
                {PHONE_DISPLAY}
              </a>
              <a
                href="#quote"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-aqua-500 px-5 py-3 text-center text-base font-semibold text-navy-950"
              >
                Free Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
