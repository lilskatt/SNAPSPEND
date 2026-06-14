import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HERO,
  STATS,
  PRESS,
  SERVICES_PREVIEW,
  SERVICES,
  TESTIMONIALS,
  BLOG,
  BLOG_POSTS,
  CTA_SECTION,
} from '../content'

// ── Intersection Observer hook ──────────────────────────────────────────────
function useIntersectionObserver(options = {}) {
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
      { threshold: 0.12, ...options }
    )
    el.querySelectorAll('.fade-in').forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])
  return ref
}

// ── Testimonial Carousel (mobile) / Grid (desktop) ─────────────────────────
function TestimonialSection() {
  const [activeIdx, setActiveIdx] = useState(0)
  const items = TESTIMONIALS.items

  return (
    <section
      className="py-24 lg:py-32"
      style={{ backgroundColor: 'var(--color-bg-secondary)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-tag mx-auto w-fit">{TESTIMONIALS.tag}</div>
          <h2
            className="text-4xl lg:text-5xl font-bold mt-4 mb-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {TESTIMONIALS.headline}
          </h2>
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((t) => (
            <div
              key={t.name}
              className="glass-card flex flex-col gap-4 relative"
            >
              <div
                className="text-5xl font-bold leading-none"
                style={{ color: 'rgba(168,85,247,0.35)', fontFamily: "'Space Grotesk', sans-serif" }}
              >
                &ldquo;
              </div>
              <p className="text-slate-300 leading-relaxed text-sm flex-1">{t.quote}</p>
              <div className="flex items-center gap-3 mt-2">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.title}, {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden">
          <div className="glass-card flex flex-col gap-4">
            <div
              className="text-5xl font-bold leading-none"
              style={{ color: 'rgba(168,85,247,0.35)', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              &ldquo;
            </div>
            <p className="text-slate-300 leading-relaxed">{items[activeIdx].quote}</p>
            <div className="flex items-center gap-3 mt-2">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}
              >
                {items[activeIdx].avatar}
              </div>
              <div>
                <div className="text-white text-sm font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{items[activeIdx].name}</div>
                <div className="text-slate-500 text-xs">{items[activeIdx].title}, {items[activeIdx].company}</div>
              </div>
            </div>
          </div>
          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: i === activeIdx ? '24px' : '8px',
                  height: '8px',
                  background: i === activeIdx ? '#a78bfa' : 'rgba(124,58,237,0.3)',
                }}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Blog preview cards with slide-up overlay ───────────────────────────────
function BlogPreview() {
  const preview = BLOG_POSTS.slice(0, 3)

  return (
    <section
      className="py-24 lg:py-32"
      style={{ backgroundColor: 'var(--color-bg-primary)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-tag mx-auto w-fit">{BLOG.tag}</div>
          <h2
            className="text-4xl lg:text-5xl font-bold mt-4 mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {BLOG.headline}
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">{BLOG.subheadline}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {preview.map((post) => (
            <div
              key={post.id}
              className="blog-card-root glass-card relative overflow-hidden"
              style={{ minHeight: '240px', cursor: 'pointer' }}
            >
              <div className="mb-3">
                <span
                  className="text-xs font-bold uppercase tracking-widest px-2 py-1 rounded"
                  style={{ background: 'rgba(124,58,237,0.2)', color: '#a78bfa' }}
                >
                  {post.tag}
                </span>
              </div>
              <h3
                className="text-lg font-semibold text-white mb-3 leading-snug"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {post.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
              <div className="mt-4 flex items-center gap-3 text-slate-500 text-xs">
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>

              {/* Hover overlay */}
              <div className="blog-card-overlay">
                <span
                  className="text-xs font-bold uppercase tracking-widest mb-2"
                  style={{ color: '#a78bfa' }}
                >
                  {post.tag}
                </span>
                <h3
                  className="text-base font-semibold text-white mb-3 leading-snug"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {post.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">{post.fullExcerpt}</p>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 text-violet-400 text-sm font-semibold hover:text-violet-300 transition-colors"
                >
                  Read more
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/blog" className="btn-secondary text-base px-8 py-4">
            {BLOG.cta.label}
          </Link>
        </div>
      </div>
    </section>
  )
}

// ── Marquee ticker ──────────────────────────────────────────────────────────
function MarqueeTicker() {
  const outlets = [...PRESS.outlets, ...PRESS.outlets] // double for seamless loop

  return (
    <section
      className="py-10 border-y overflow-hidden"
      style={{
        borderColor: 'rgba(124,58,237,0.15)',
        backgroundColor: 'rgba(10,15,30,0.6)',
      }}
    >
      <div className="text-center mb-5">
        <span
          className="text-xs font-bold uppercase tracking-[0.2em]"
          style={{ color: 'rgba(148,163,184,0.6)' }}
        >
          {PRESS.label}
        </span>
      </div>
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #0a0f1e, transparent)' }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #0a0f1e, transparent)' }}
        />
        <div className="marquee-track">
          {outlets.map((name, i) => (
            <div
              key={i}
              className="flex items-center gap-8 mx-12 flex-shrink-0"
            >
              <span
                className="text-lg font-bold whitespace-nowrap"
                style={{
                  color: 'rgba(203,213,225,0.55)',
                  fontFamily: "'Space Grotesk', sans-serif",
                  letterSpacing: '0.04em',
                }}
              >
                {name}
              </span>
              <span style={{ color: 'rgba(124,58,237,0.4)', fontSize: '1rem' }}>✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Main Home component ─────────────────────────────────────────────────────
export default function Home() {
  const sectionsRef = useIntersectionObserver()

  return (
    <div ref={sectionsRef}>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-mesh">
        {/* Glow orbs */}
        <div className="glow-orb-1" />
        <div className="glow-orb-2" />
        <div className="glow-orb-3" />

        {/* Grid lines overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage: 'linear-gradient(rgba(124,58,237,1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="fade-in">
            <div className="section-tag mb-8 mx-auto w-fit">
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: '#a78bfa' }}
              />
              {HERO.tag}
            </div>
          </div>

          <h1
            className="fade-in fade-in-delay-1 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight mb-8"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {HERO.headline.split('\n').map((line, i, arr) => (
              <span key={i}>
                {i === arr.length - 1 ? (
                  <span className="text-gradient">{line}</span>
                ) : (
                  line
                )}
                {i < arr.length - 1 && <br />}
              </span>
            ))}
          </h1>

          <p className="fade-in fade-in-delay-2 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            {HERO.subheadline}
          </p>

          <div className="fade-in fade-in-delay-3 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to={HERO.cta_primary.to} className="btn-primary-glow text-base px-8 py-4">
              {HERO.cta_primary.label}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link to={HERO.cta_secondary.to} className="btn-secondary text-base px-8 py-4">
              {HERO.cta_secondary.label}
            </Link>
          </div>

          {/* Stats */}
          <div className="fade-in fade-in-delay-4 mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-3xl font-bold mb-1 text-gradient"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div
            className="w-px h-12 animate-pulse"
            style={{ background: 'linear-gradient(to bottom, rgba(124,58,237,0.6), transparent)' }}
          />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <MarqueeTicker />

      {/* ── ABOUT TEASER ── */}
      <section
        className="py-24 lg:py-32 relative overflow-hidden"
        style={{ backgroundColor: 'var(--color-bg-secondary)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="fade-in order-2 lg:order-1">
              <div
                className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0"
                style={{
                  background: 'linear-gradient(135deg, #1e1040 0%, #0d0a2e 30%, #1a0a3e 60%, #0f0a28 100%)',
                  border: '1px solid rgba(124,58,237,0.25)',
                  boxShadow: '0 0 80px rgba(124,58,237,0.12)',
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'radial-gradient(ellipse at 30% 40%, rgba(124,58,237,0.35) 0%, transparent 55%), radial-gradient(ellipse at 75% 70%, rgba(232,121,249,0.2) 0%, transparent 50%)',
                  }}
                />
                <div
                  className="absolute bottom-0 left-0 right-0 h-1/3"
                  style={{ background: 'linear-gradient(to top, rgba(5,8,20,0.8), transparent)' }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold"
                    style={{
                      background: 'linear-gradient(135deg, rgba(124,58,237,0.8), rgba(232,121,249,0.6))',
                      fontFamily: "'Space Grotesk', sans-serif",
                      color: 'rgba(255,255,255,0.9)',
                      boxShadow: '0 0 40px rgba(124,58,237,0.4)',
                    }}
                  >
                    EU
                  </div>
                </div>
                <div
                  className="absolute top-4 right-4 w-12 h-12 rounded-full"
                  style={{ background: 'rgba(232,121,249,0.15)', border: '1px solid rgba(232,121,249,0.3)' }}
                />
              </div>
            </div>

            <div className="fade-in fade-in-delay-1 order-1 lg:order-2">
              <div className="section-tag">About Elle</div>
              <h2
                className="text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Where AI Strategy Meets{' '}
                <span className="text-gradient">Real-World Impact</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-6">
                I'm Elle Ullmann — AI strategist, consultant, and creator with over eight years of hands-on experience turning cutting-edge AI research into business-ready solutions.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                From Fortune 500 boardrooms to scrappy startups, I've helped organizations across industries navigate the AI landscape, avoid costly pitfalls, and deploy solutions that move the needle.
              </p>
              <p className="text-slate-400 leading-relaxed mb-10">
                When I'm not consulting, I create content that makes AI accessible — breaking down complex concepts into actionable insights that anyone can use.
              </p>
              <Link to="/services" className="btn-primary">
                See How I Can Help
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section
        className="py-24 lg:py-32"
        style={{ backgroundColor: 'var(--color-bg-primary)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="fade-in section-tag mx-auto w-fit">{SERVICES_PREVIEW.tag}</div>
            <h2
              className="fade-in fade-in-delay-1 text-4xl lg:text-5xl font-bold mt-4 mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span className="text-gradient">{SERVICES_PREVIEW.headline}</span>
            </h2>
            <p className="fade-in fade-in-delay-2 text-slate-400 text-lg max-w-2xl mx-auto">
              {SERVICES_PREVIEW.subheadline}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, i) => (
              <div
                key={service.title}
                className={`fade-in fade-in-delay-${i + 1} glass-card relative overflow-hidden group`}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{ background: 'radial-gradient(ellipse at top left, rgba(168,85,247,0.12), transparent 60%)' }}
                />
                {/* Service badge */}
                {service.tag && (
                  <div className="absolute top-4 right-4">
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(232,121,249,0.15)', color: '#e879f9', border: '1px solid rgba(232,121,249,0.3)' }}
                    >
                      {service.tag}
                    </span>
                  </div>
                )}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 text-2xl"
                  style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.25)' }}
                >
                  {service.icon}
                </div>
                <h3
                  className="text-lg font-semibold text-white mb-3"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {service.title}
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm mb-5">{service.shortDesc}</p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-violet-400 text-sm font-medium hover:text-violet-300 transition-colors duration-200 group/link"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Learn more
                  <svg
                    width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    className="transition-transform duration-200 group-hover/link:translate-x-1"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <TestimonialSection />

      {/* ── BLOG PREVIEW ── */}
      <BlogPreview />

      {/* ── FINAL CTA BANNER ── */}
      <section
        className="py-24 lg:py-32 relative overflow-hidden"
        style={{ backgroundColor: 'var(--color-bg-secondary)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 70% 80% at 50% 50%, rgba(124,58,237,0.12) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(124,58,237,1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in section-tag mx-auto w-fit mb-6">Ready to Start?</div>
          <h2
            className="fade-in fade-in-delay-1 text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {CTA_SECTION.headline.split('Now.')[0]}
            <span className="text-gradient">Now.</span>
          </h2>
          <p className="fade-in fade-in-delay-2 text-slate-400 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            {CTA_SECTION.subheadline}
          </p>
          <div className="fade-in fade-in-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={CTA_SECTION.cta_primary.to} className="btn-primary-glow text-base px-8 py-4">
              {CTA_SECTION.cta_primary.label}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link to={CTA_SECTION.cta_secondary.to} className="btn-secondary text-base px-8 py-4">
              {CTA_SECTION.cta_secondary.label}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
