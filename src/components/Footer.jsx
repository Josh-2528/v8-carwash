import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-dark-card text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-black text-xl tracking-tight mb-3">V8 AUTO CARWASH</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              South West Sydney's premium touch-free automatic car wash. Open 24/7.
            </p>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-text-muted mb-3">Locations</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://maps.google.com/?q=40+Edward+St+Camden+NSW+2570"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-neon-red transition-colors"
                >
                  Camden — 40 Edward St
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=157+Smeaton+Grange+Rd+Smeaton+Grange+NSW+2567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-neon-red transition-colors"
                >
                  Smeaton Grange — 157 Smeaton Grange Rd
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-text-muted mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:0290904478" className="text-gray-400 hover:text-neon-red transition-colors">
                  02 9090 4478
                </a>
              </li>
              <li>
                <a href="mailto:camdencarwashgroup@hotmail.com" className="text-gray-400 hover:text-neon-red transition-colors">
                  camdencarwashgroup@hotmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/camdencarwash_v8autocarwash/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-neon-red transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs">&copy; 2025 V8 Auto Carwash Group</p>
          <div className="flex gap-6 text-xs">
            <Link to="/" className="text-gray-600 hover:text-gray-400 transition-colors">Home</Link>
            <Link to="/rocket-wash" className="text-gray-600 hover:text-gray-400 transition-colors">Rocket Wash</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
