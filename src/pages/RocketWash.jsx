import { useEffect, useRef, useState } from 'react'

function GallerySlot({ index }) {
  const [hasImage, setHasImage] = useState(false)
  const src = `/images/rocket-wash/${index + 1}.jpg`

  useEffect(() => {
    const img = new Image()
    img.onload = () => setHasImage(true)
    img.onerror = () => setHasImage(false)
    img.src = src
  }, [src])

  if (hasImage) {
    return (
      <img
        src={src}
        alt={`Rocket Wash photo ${index + 1}`}
        className="w-full h-48 sm:h-56 object-cover rounded-xl"
        loading="lazy"
      />
    )
  }

  return (
    <div className="w-full h-48 sm:h-56 rounded-xl bg-dark-lighter border border-white/5" />
  )
}

export default function RocketWash() {
  const pageRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (pageRef.current) {
      pageRef.current.querySelectorAll('.fade-in').forEach((el) => observer.observe(el))
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={pageRef}>
      {/* Hero */}
      <section className="relative pt-28 pb-16 px-4 overflow-hidden">
        <img
          src="/images/photo-5.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/90 to-dark" />
        <div className="relative max-w-3xl mx-auto text-center">
          <span className="text-xs font-bold text-neon-red uppercase tracking-widest">For Operators</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-4 tracking-tight leading-tight">
            Rocket Wash — Touch-Free Automatic Wash Systems
          </h1>
          <p className="text-text-muted text-lg mt-6 max-w-xl mx-auto leading-relaxed">
            Configured for Australian conditions. Supplied by V8 Auto Carwash Group.
          </p>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-4 bg-dark-card">
        <div className="max-w-3xl mx-auto fade-in">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">About the Machine</h2>
          <div className="mt-6 space-y-4 text-text-muted leading-relaxed">
            <p>
              The Rocket Wash is a touch-free automatic car wash system built by Leisu Wash. V8 Auto Carwash Group spent over a year configuring it specifically for Australian conditions and compliance standards.
            </p>
            <p>
              The first unit is installed and operating at our Smeaton Grange site. V8 buys, configures, and supplies these machines to other car wash operators across Australia.
            </p>
            <p>
              100% touch-free — no brushes contact the vehicle. Configured for Australian power, water, and compliance standards.
            </p>
          </div>
        </div>
      </section>

      {/* Machine photos */}
      <section className="py-2 bg-dark">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 gap-2">
            <img src="/images/photo-5.png" alt="Rocket Wash bay with neon lighting" className="w-full h-48 sm:h-64 object-cover rounded-lg" loading="lazy" />
            <img src="/images/photo-7.png" alt="Vehicle in Rocket Wash" className="w-full h-48 sm:h-64 object-cover rounded-lg" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-dark">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center tracking-tight fade-in">Features</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-12">
            {[
              'Precision Jets',
              'Ceramic Protectant',
              'Tri-Colour Foam',
              'Spot-Free Rinse',
              'Air Dryers',
              'High Side Blasters',
              'Bug Remover',
            ].map((feature, i) => (
              <div
                key={feature}
                className="bg-dark-card rounded-xl p-5 text-center border border-white/5 fade-in hover:border-neon-blue/20 transition-colors"
              >
                <p className="text-white font-semibold text-sm">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wash Packages */}
      <section className="py-20 px-4 bg-dark-card">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center tracking-tight fade-in">
            Wash Packages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {/* Ultimate */}
            <div className="rounded-2xl p-8 text-white border border-neon-red/20 fade-in glow-red" style={{ background: 'linear-gradient(145deg, #1A1A1A, #111)' }}>
              <div className="flex items-baseline justify-between">
                <h3 className="text-xl font-bold">Ultimate</h3>
                <span className="text-3xl font-black text-neon-red">$18</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-sm text-text-muted">
                {[
                  'High Side Blasters',
                  'Bug Remover',
                  'Pre-Soak 1+2',
                  'High Pressure Rinse',
                  'Ceramic Total Body Protectant',
                  'Tri-Colour Foaming Wax',
                  'Spot Free Rinse',
                  'Air Dryers',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-neon-red flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Express */}
            <div className="bg-dark rounded-2xl p-8 border border-white/5 fade-in">
              <div className="flex items-baseline justify-between">
                <h3 className="text-xl font-bold text-white">Express</h3>
                <span className="text-3xl font-black text-neon-blue">$17</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-sm text-text-muted">
                {[
                  'High Side Blasters',
                  'Bug Remover',
                  'Pre-Soak 1+2',
                  'High Pressure Rinse',
                  'Clear Coat Protectant',
                  'Spot Free Rinse',
                  'No Dryer',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-neon-blue flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Max Vehicle Dimensions */}
      <section className="py-16 px-4 bg-dark">
        <div className="max-w-3xl mx-auto fade-in">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center tracking-tight">
            Max Vehicle Dimensions
          </h2>
          <div className="flex flex-wrap justify-center gap-12 mt-10">
            {[
              { label: 'Length', value: '6.2m' },
              { label: 'Height', value: '2.1m' },
              { label: 'Width', value: '2.9m' },
            ].map((dim) => (
              <div key={dim.label} className="text-center">
                <p className="text-3xl font-black text-neon-blue">{dim.value}</p>
                <p className="text-text-muted text-sm mt-1">{dim.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 px-4 bg-dark-card">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center tracking-tight fade-in">Gallery</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-12 fade-in">
            {[...Array(6)].map((_, i) => (
              <GallerySlot key={i} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark to-dark" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-[0.03]" style={{ background: 'radial-gradient(circle, #FF1744, transparent 70%)' }} />
        <div className="relative max-w-2xl mx-auto text-center fade-in">
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Interested in a Rocket Wash?
          </h2>
          <p className="text-text-muted mt-4">
            Get in touch to discuss supply, configuration, and installation for your site.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <a
              href="mailto:camdencarwashgroup@hotmail.com"
              className="bg-neon-red hover:bg-neon-red-dark text-white font-semibold px-10 py-4 rounded-lg transition-all text-base glow-red-btn"
            >
              Enquire Now
            </a>
            <a
              href="tel:0290904478"
              className="border border-white/10 hover:border-white/30 text-white font-semibold px-10 py-4 rounded-lg transition-colors text-base"
            >
              02 9090 4478
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
