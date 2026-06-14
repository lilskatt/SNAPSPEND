import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { SERVICES, CTA_SECTION } from '../content'

function useIntersectionObserver() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    el.querySelectorAll('.fade-in').forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])
  return ref
}

const serviceIcons = [
  (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
    </svg>
  ),
  (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
    </svg>
  ),
  (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
    </svg>
  ),
  (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
    </svg>
  ),
]

export default function Services() {
  const sectionsRef = useIntersectionObserver()

  return (
    <div ref={sectionsRef} style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      {/* HERO */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(124,58,237,0.15) 0%, transparent 70%)' }}
        />
        <div className="glow-orb-1" style={{ opacity: 0.12 }} />
        <div className="glow-orb-2" style={{ opacity: 0.1 }} />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in section-tag mx-auto w-fit">Services</div>
          <h1
            className="fade-in fade-in-delay-1 text-5xl lg:text-6xl font-bold mt-6 mb-6 leading-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            How I Help You <span className="text-gradient">Win With AI</span>
          </h1>
          <p className="fade-in fade-in-delay-2 text-slate-400 text-xl leading-relaxed max-w-2xl mx-auto">
            Four focused offerings designed to take you from AI-curious to AI-powered — with real results at every stage.
          </p>
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-12">
            {SERVICES.map((service, i) => (
              <div
                key={service.title}
                className={`fade-in fade-in-delay-${i + 1} glass-card relative overflow-hidden`}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.6), transparent)' }}
                />
                {service.tag && (
                  <div className="absolute top-6 right-6">
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full"
                      style={{ background: 'rgba(232,121,249,0.13)', color: '#e879f9', border: '1px solid rgba(232,121,249,0.3)' }}
                    >
                      {service.tag}
                    </span>
                  </div>
                )}

                <div className="p-2 lg:p-4 grid lg:grid-cols-2 gap-12">
                  <div>
                    <div className="flex items-start gap-5 mb-6">
                      <div
                        className="w-16 h-16 rounded-xl flex items-center justify-center text-violet-400 flex-shrink-0"
                        style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.25)' }}
                      >
                        {serviceIcons[i]}
                      </div>
                      <div>
                        <h2
                          className="text-2xl lg:text-3xl font-bold text-white"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {service.title}
                        </h2>
                        <p className="text-base font-medium mt-1" style={{ color: '#c4b5fd', fontFamily: "'Space Grotesk', sans-serif" }}>
                          {service.shortDesc}
                        </p>
                      </div>
                    </div>

                    <p className="text-slate-400 leading-relaxed mb-8">{service.description}</p>

                    <div className="mb-8 p-5 rounded-xl" style={{ background: 'rgba(124,58,237,0.07)', border: '1px solid rgba(124,58,237,0.15)' }}>
                      <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#a78bfa' }}>Ideal For</div>
                      <p className="text-slate-300 text-sm leading-relaxed">Organizations at any stage of their AI journey who need clarity, execution, or capability-building.</p>
                    </div>

                    <Link to="/contact" className="btn-primary-glow">
                      Get Started
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </Link>
                  </div>

                  <div>
                    <div className="text-sm font-bold uppercase tracking-widest mb-6" style={{ color: '#a78bfa', fontFamily: "'Space Grotesk', sans-serif" }}>
                      What&#39;s Included
                    </div>
                    <ul className="flex flex-col gap-4">
                      {service.features.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <div
                            className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{ background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(168,85,247,0.4)' }}
                          >
                            <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M2 6l3 3 5-5"/>
                            </svg>
                          </div>
                          <span className="text-slate-300 text-sm leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING TEASER */}
      <section className="py-24 lg:py-32 relative overflow-hidden" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(124,58,237,0.08) 0%, transparent 70%)' }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in section-tag mx-auto w-fit">Investment</div>
          <h2
            className="fade-in fade-in-delay-1 text-4xl lg:text-5xl font-bold mt-6 mb-6 leading-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Pricing That Fits <span className="text-gradient">Your Stage</span>
          </h2>
          <p className="fade-in fade-in-delay-2 text-slate-400 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            Every engagement is scoped to your unique needs. Right-sized solutions that deliver maximum return on your investment.
          </p>

          <div className="fade-in fade-in-delay-3 grid sm:grid-cols-3 gap-6 mb-12">
            {[
              { tier: 'Workshop', range: 'From $3,500', desc: 'Single-day or half-day focused sessions for your team.' },
              { tier: 'Strategy', range: 'From $15,000', desc: 'Comprehensive AI roadmap and strategic consulting engagement.' },
              { tier: 'Implementation', range: 'Custom', desc: 'Ongoing partnership scoped to your technical requirements.' },
            ].map((p) => (
              <div key={p.tier} className="glass-card text-center">
                <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#a78bfa', fontFamily: "'Space Grotesk', sans-serif" }}>{p.tier}</div>
                <div className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{p.range}</div>
                <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="fade-in fade-in-delay-4">
            <p className="text-slate-500 text-sm mb-8">All projects start with a free 30-minute discovery call to assess fit and scope.</p>
            <Link to="/contact" className="btn-primary-glow text-base px-8 py-4">
              {CTA_SECTION.cta_primary.label}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
