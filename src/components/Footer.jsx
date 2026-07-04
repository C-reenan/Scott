import { Phone, Mail, MapPin } from 'lucide-react'
import SmartImage from './SmartImage.jsx'

const PHONE_DISPLAY = '07853 397991'
const PHONE_TEL = '+447853397991'
const EMAIL = 'info@waltonsexteriorcleaning.co.uk'

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 pt-16 text-mist-100/80">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <SmartImage
                src="/images/logo.jpg"
                alt="Walton's Exterior Home Cleaning logo"
                compact
                className="h-10 w-10 rounded-full object-cover ring-2 ring-aqua-400/50"
              />
              <span className="font-display text-base font-semibold text-white">
                Walton&apos;s Exterior Cleaning
              </span>
            </div>
            <p className="mt-4 text-sm">
              Family-owned pressure washing serving Acocks Green, Birmingham (B27) and the surrounding area.
            </p>
            <a
              href="https://www.instagram.com/waltonexteriorcleaning/"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-aqua-400 hover:text-aqua-300"
            >
              <InstagramIcon className="h-4 w-4" />
              @waltonexteriorcleaning
            </a>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#services" className="hover:text-aqua-400">Services</a></li>
              <li><a href="#gallery" className="hover:text-aqua-400">Gallery</a></li>
              <li><a href="#quote" className="hover:text-aqua-400">Free Quote</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>House Washing</li>
              <li>Roof Cleaning</li>
              <li>Driveways &amp; Patios</li>
              <li>Screen Enclosures</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-aqua-400" />
                <a href={`tel:${PHONE_TEL}`} className="hover:text-aqua-400">{PHONE_DISPLAY}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-aqua-400" />
                <a href={`mailto:${EMAIL}`} className="hover:text-aqua-400">{EMAIL}</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-aqua-400" />
                Acocks Green, Birmingham B27
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs sm:flex-row">
          <p>&copy; {year} Walton&apos;s Exterior Home Cleaning. All rights reserved.</p>
          <p>Fully Insured · Locally Owned &amp; Operated</p>
        </div>
      </div>
    </footer>
  )
}
