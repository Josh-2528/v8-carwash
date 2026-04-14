import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const isHome = location.pathname === '/'

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-white font-black text-xl tracking-tight">
            V8 AUTO CARWASH
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isHome ? 'text-white' : 'text-text-muted hover:text-white'
              }`}
            >
              Home
            </Link>
            <a
              href={isHome ? '#locations' : '/#locations'}
              className="text-sm font-medium text-text-muted hover:text-white transition-colors"
            >
              Locations
            </a>
            <Link
              to="/rocket-wash"
              className={`text-sm font-medium transition-colors ${
                !isHome ? 'text-white' : 'text-text-muted hover:text-white'
              }`}
            >
              Rocket Wash
            </Link>
            <a
              href="tel:0290904478"
              className="bg-neon-red text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-neon-red-dark transition-colors glow-red-btn"
            >
              Call Us
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-dark border-t border-white/5">
          <div className="px-4 py-4 space-y-3">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="block text-white font-medium"
            >
              Home
            </Link>
            <a
              href={isHome ? '#locations' : '/#locations'}
              onClick={() => setOpen(false)}
              className="block text-text-muted font-medium"
            >
              Locations
            </a>
            <Link
              to="/rocket-wash"
              onClick={() => setOpen(false)}
              className="block text-text-muted font-medium"
            >
              Rocket Wash
            </Link>
            <a
              href="tel:0290904478"
              className="block bg-neon-red text-white text-center font-semibold px-5 py-2.5 rounded-lg"
            >
              Call Us
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
