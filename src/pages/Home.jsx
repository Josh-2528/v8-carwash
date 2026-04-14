import { useEffect, useRef } from 'react'

const camdenReviews = [
  { name: 'Natasha Bickel', text: 'Brodie was polite & very helpful with a great attitude.' },
  { name: 'Claire Brown', text: 'Brody was very polite and did a great job on my car. My car looks amazing — there was a line up and he got through all cars with ease.' },
  { name: 'Georgie Williams', text: 'Brodie was very friendly and helpful at the touchless carwash! Will definitely be returning — my car looks amazing' },
  { name: 'Vince Z', text: 'Staff at the car wash are tops. Brodie goes above and beyond every time I attend. Thanks guys.' },
  { name: 'Cassandra Morrison', text: 'I always come here, staff is always lovely. Thank you Brodie for your friendly customer service' },
  { name: 'Katherine Stoelwinder', text: 'Very easy to use and reasonably priced. The location was easy to find and access — which for an out-of-towner was a bonus!' },
]

const v8Reviews = [
  { name: 'Louise Reilly', text: 'Had such a great experience here. The customer service from the younger guy there was fabulous. Car came out looking great with the complimentary brush service.' },
  { name: 'Cass Clark', text: 'Best carwash in the area. I drive past 3 others just to come to V8 carwash. Brilliant clean every time. Staff are great too. Highly recommend.' },
  { name: 'Penney', text: 'I used the auto wash and it was brilliant. My car was filthy, covered in bugs and dirt — and it got 95% of the baked-on bug guts and grime off.' },
  { name: 'Steven Snell', text: 'Best car wash around, gotta love brushless! Great service from the lads — very friendly and professional. Highly recommended.' },
  { name: 'Alison Rose', text: 'Best car wash in the area. Nicest blokes working at it. Love that it doesn\'t touch your car. My number plate got broken at another local one that has brushes.' },
  { name: 'Alfred Cuthbert', text: 'The staff at V8 Carwash in Smeaton Grange are the best. They never whinge and are very polite. Car comes out nice every time. Thanks.' },
]

function StarRating() {
  return (
    <div className="flex gap-0.5 text-neon-red">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function ReviewCard({ review }) {
  return (
    <div className="bg-dark-card rounded-xl p-6 border border-white/5 min-w-[300px] max-w-[360px] flex-shrink-0 hover:border-neon-red/20 transition-colors" style={{ boxShadow: '0 0 15px rgba(255,23,68,0.04)' }}>
      <StarRating />
      <p className="text-gray-300 text-sm leading-relaxed mt-3 mb-4">"{review.text}"</p>
      <p className="text-white font-semibold text-sm">{review.name}</p>
    </div>
  )
}

export default function Home() {
  const pageRef = useRef(null)
  const reviewsRef = useRef(null)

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
      <section className="relative min-h-[90vh] flex items-center justify-center pt-16 overflow-hidden">
        <img
          src="/images/photo-5.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/60 to-dark" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
            Touch-Free. Scratch-Free.<br />Open 24/7.
          </h1>
          <p className="text-text-muted text-lg sm:text-xl mt-6 leading-relaxed max-w-xl mx-auto">
            South West Sydney's premium automatic car wash — no brushes, no damage, just clean.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <a
              href="#locations"
              className="bg-neon-red hover:bg-neon-red-dark text-white font-semibold px-8 py-3.5 rounded-lg transition-all text-base glow-red-btn"
            >
              Find a Location
            </a>
            <a
              href="tel:0290904478"
              className="border-2 border-white/20 hover:border-white/40 text-white font-semibold px-8 py-3.5 rounded-lg transition-colors text-base"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-dark">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-white text-center tracking-tight fade-in">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
            {[
              {
                step: '01',
                title: 'Drive In',
                desc: 'Open 24/7, no appointment needed',
                icon: (
                  <svg className="w-10 h-10 text-neon-red" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                  </svg>
                ),
              },
              {
                step: '02',
                title: 'We Clean',
                desc: '100% touch-free automatic wash, zero brushes',
                icon: (
                  <svg className="w-10 h-10 text-neon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
                  </svg>
                ),
              },
              {
                step: '03',
                title: 'Drive Out',
                desc: 'Spotless finish, no scratches, every time',
                icon: (
                  <svg className="w-10 h-10 text-neon-red" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.745 3.745 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div key={item.step} className="text-center fade-in">
                <div className="w-20 h-20 rounded-2xl bg-dark-card border border-white/5 flex items-center justify-center mx-auto mb-5">
                  {item.icon}
                </div>
                <span className="text-xs font-bold text-neon-red uppercase tracking-widest">Step {item.step}</span>
                <h3 className="text-xl font-bold text-white mt-2">{item.title}</h3>
                <p className="text-text-muted mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo strip */}
      <section className="py-2 bg-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-2">
            <img src="/images/photo-2.png" alt="Car in wash bay" className="w-full h-40 sm:h-56 object-cover rounded-lg opacity-80" loading="lazy" />
            <img src="/images/photo-6.png" alt="Touch-free wash in action" className="w-full h-40 sm:h-56 object-cover rounded-lg opacity-80" loading="lazy" />
            <img src="/images/photo-7.png" alt="Car being washed" className="w-full h-40 sm:h-56 object-cover rounded-lg opacity-80" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Locations */}
      <section id="locations" className="py-20 px-4 bg-dark-card scroll-mt-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-white text-center tracking-tight fade-in">
            Our Locations
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-14">
            {/* Camden */}
            <div className="bg-dark rounded-2xl p-6 sm:p-8 border border-white/5 fade-in glow-blue">
              <div className="flex items-center gap-3 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-semibold text-green-400 uppercase tracking-wider">Open 24/7</span>
              </div>
              <h3 className="text-2xl font-bold text-white mt-3">Camden Car Wash</h3>
              <p className="text-text-muted text-sm mt-1">40 Edward St, Camden NSW 2570</p>
              <p className="text-text-muted text-sm">Staff on site Mon–Sat 9am–5pm (free pre-wash scrub)</p>

              <div className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-text-muted">Touch-Free Automatic Wash</span>
                  <span className="font-semibold text-white">$20–$22</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-text-muted">Self-Serve Bays (×4)</span>
                  <span className="font-semibold text-white">$1 to start</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-text-muted">Dog Wash (×2)</span>
                  <span className="font-semibold text-white">$10</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-text-muted">Vacuums (×9)</span>
                  <span className="font-semibold text-white">$2</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-text-muted">Mat Washer</span>
                  <span className="font-semibold text-white">$4</span>
                </div>
              </div>

              <div className="mt-5 text-sm text-gray-500 space-y-1">
                <p>Vending machines on site</p>
                <p>Espresso One coffee truck: Weekdays 5:30am–2pm, Sat 5:30am–1pm, Sun 7am–1pm</p>
                <p>Payment: Card and cash (auto machines), coins and card tap (self-serve)</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <a
                  href="https://maps.google.com/?q=40+Edward+St+Camden+NSW+2570"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-neon-blue hover:brightness-110 text-white font-semibold py-3 rounded-lg transition-all text-sm"
                >
                  Get Directions
                </a>
                <a
                  href="https://www.google.com/search?q=Camden+Car+Wash+Reviews&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOXFG5ldBM5KMvm7VkaoGJ2zRsrDicc4YZPuE2g4eqGtfKMhFcPCcZhw3zQad54WEWrzqDO67Kow00jjZfxPrL6nFLSNQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center border border-white/10 text-white hover:border-white/30 font-semibold py-3 rounded-lg transition-colors text-sm"
                >
                  See Reviews
                </a>
              </div>
            </div>

            {/* V8 Smeaton Grange */}
            <div className="bg-dark rounded-2xl p-6 sm:p-8 border border-white/5 fade-in glow-red">
              <div className="flex items-center gap-3 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-semibold text-green-400 uppercase tracking-wider">Open 24/7</span>
              </div>
              <h3 className="text-2xl font-bold text-white mt-3">V8 Car Wash</h3>
              <p className="text-text-muted text-sm mt-1">157 Smeaton Grange Rd, Smeaton Grange NSW 2567</p>
              <p className="text-text-muted text-sm">Staff on site Mon–Sat 9am–5pm (free pre-wash scrub)</p>

              <div className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-text-muted">Automatic Wash</span>
                  <span className="font-semibold text-white">$20–$22</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-text-muted">Self-Serve Bays</span>
                  <span className="font-semibold text-white">$1 to start</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-text-muted">Mat Washer</span>
                  <span className="font-semibold text-white">$1 to start</span>
                </div>
              </div>

              <div className="mt-5 text-sm text-gray-500 space-y-1">
                <p>Payment: Card and cash (auto machines), coins and card tap (self-serve)</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <a
                  href="https://maps.google.com/?q=157+Smeaton+Grange+Rd+Smeaton+Grange+NSW+2567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-neon-blue hover:brightness-110 text-white font-semibold py-3 rounded-lg transition-all text-sm"
                >
                  Get Directions
                </a>
                <a
                  href="https://www.google.com/search?q=V8+Auto+Carwash+Reviews&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOf_bvgCq21X_oyCMCTkcR6ufyH72gDzFmQb7DSd-YO3RJaRV414J-PSdNl622I-Q8Mp9OGUs0mntN1EYO7r9Ot8teF7k"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center border border-white/10 text-white hover:border-white/30 font-semibold py-3 rounded-lg transition-colors text-sm"
                >
                  See Reviews
                </a>
              </div>
            </div>
          </div>

          {/* Coming Soon */}
          <div className="mt-8 bg-dark rounded-xl p-5 text-center border border-white/5 fade-in">
            <p className="text-sm font-semibold text-text-muted">
              <span className="text-neon-red">Coming Soon</span> — Mittagong NSW &nbsp;·&nbsp; Granville NSW
            </p>
          </div>
        </div>
      </section>

      {/* Why Touch-Free */}
      <section className="py-20 px-4 bg-dark">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-white text-center tracking-tight fade-in">
            Why Touch-Free?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-14">
            {[
              {
                title: 'No Brushes, No Scratches',
                desc: 'Conventional car washes use abrasive brushes that swirl and scratch your paint. Ours doesn\'t touch your car.',
                iconBg: 'bg-neon-red/10',
                iconColor: 'text-neon-red',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                title: 'Safe for All Finishes',
                desc: 'Ceramic coatings, PPF, matte wraps — our wash is safe for them all.',
                iconBg: 'bg-neon-blue/10',
                iconColor: 'text-neon-blue',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                ),
              },
              {
                title: 'Precision Jets',
                desc: 'High-pressure water and detergent do the work, not contact.',
                iconBg: 'bg-neon-blue/10',
                iconColor: 'text-neon-blue',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                  </svg>
                ),
              },
              {
                title: 'Rated 4.4\u2605 Across Both Locations',
                desc: 'Hundreds of happy customers. Check the reviews.',
                iconBg: 'bg-neon-red/10',
                iconColor: 'text-neon-red',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div key={item.title} className="bg-dark-card rounded-xl p-6 border border-white/5 fade-in">
                <div className={`w-14 h-14 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center mb-4`}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-text-muted text-sm mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 px-4 bg-dark-card">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-white text-center tracking-tight fade-in">
            What Our Customers Say
          </h2>

          {/* Camden Reviews */}
          <div className="mt-14 fade-in">
            <h3 className="text-sm font-bold text-text-muted uppercase tracking-widest mb-5">Camden Car Wash</h3>
            <div className="relative">
              <div
                ref={reviewsRef}
                className="flex gap-4 overflow-x-auto pb-4"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {camdenReviews.map((r) => (
                  <ReviewCard key={r.name} review={r} />
                ))}
              </div>
            </div>
          </div>

          {/* V8 Reviews */}
          <div className="mt-12 fade-in">
            <h3 className="text-sm font-bold text-text-muted uppercase tracking-widest mb-5">V8 Car Wash — Smeaton Grange</h3>
            <div
              className="flex gap-4 overflow-x-auto pb-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {v8Reviews.map((r) => (
                <ReviewCard key={r.name} review={r} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative py-20 px-4 overflow-hidden">
        <img
          src="/images/photo-6.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark/85" />
        <div className="relative max-w-2xl mx-auto text-center fade-in">
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Ready for a Scratch-Free Clean?
          </h2>
          <p className="text-text-muted mt-4">
            Call our 24/7 AI receptionist or swing by any time — we never close.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <a
              href="tel:0290904478"
              className="bg-neon-red hover:bg-neon-red-dark text-white font-semibold px-10 py-4 rounded-lg transition-all text-lg glow-red-btn"
            >
              Call Now — 02 9090 4478
            </a>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mt-8 text-sm text-text-muted">
            <a href="mailto:camdencarwashgroup@hotmail.com" className="hover:text-white transition-colors">
              camdencarwashgroup@hotmail.com
            </a>
            <a
              href="https://www.instagram.com/camdencarwash_v8autocarwash/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Follow us on Instagram
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
