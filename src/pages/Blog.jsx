import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { BLOG, BLOG_POSTS, CTA_SECTION } from '../content'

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

export default function Blog() {
  const sectionsRef = useIntersectionObserver()

  return (
    <div ref={sectionsRef} style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      {/* HERO */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(124,58,237,0.15) 0%, transparent 70%)' }}
        />
        <div className="glow-orb-1" style={{ opacity: 0.12 }} />
        <div className="glow-orb-3" style={{ opacity: 0.1 }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in section-tag mx-auto w-fit">{BLOG.tag}</div>
          <h1
            className="fade-in fade-in-delay-1 text-5xl lg:text-6xl font-bold mt-6 mb-6 leading-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <span className="text-gradient">{BLOG.headline}</span>
          </h1>
          <p className="fade-in fade-in-delay-2 text-slate-400 text-xl leading-relaxed max-w-2xl mx-auto">
            {BLOG.subheadline}
          </p>
        </div>
      </section>

      {/* BLOG GRID */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, i) => (
              <div
                key={post.id}
                className={`fade-in fade-in-delay-${(i % 3) + 1} blog-card-root glass-card relative overflow-hidden`}
                style={{ minHeight: '280px' }}
              >
                <div className="mb-3">
                  <span
                    className="text-xs font-bold uppercase tracking-widest px-2 py-1 rounded"
                    style={{ background: 'rgba(124,58,237,0.2)', color: '#a78bfa' }}
                  >
                    {post.tag}
                  </span>
                </div>
                <h2
                  className="text-lg font-semibold text-white mb-3 leading-snug"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {post.title}
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-3 text-slate-500 text-xs mt-auto">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                {/* Hover overlay */}
                <div className="blog-card-overlay">
                  <span
                    className="text-xs font-bold uppercase tracking-widest mb-2 block"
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
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {post.fullExcerpt}
                  </p>
                  <div className="flex items-center gap-3 text-slate-500 text-xs mb-4">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-violet-400 text-sm font-semibold hover:text-violet-300 transition-colors"
                  >
                    Work with Elle
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-24 lg:py-32 relative overflow-hidden"
        style={{ backgroundColor: 'var(--color-bg-secondary)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 80% at 50% 50%, rgba(124,58,237,0.1) 0%, transparent 70%)' }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in section-tag mx-auto w-fit mb-6">Ready to Apply These Insights?</div>
          <h2
            className="fade-in fade-in-delay-1 text-4xl lg:text-5xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {"Let's Turn Strategy Into "}
            <span className="text-gradient">Real Results</span>
          </h2>
          <p className="fade-in fade-in-delay-2 text-slate-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            {CTA_SECTION.subheadline}
          </p>
          <div className="fade-in fade-in-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={CTA_SECTION.cta_primary.to} className="btn-primary-glow text-base px-8 py-4">
              {CTA_SECTION.cta_primary.label}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link to="/services" className="btn-secondary text-base px-8 py-4">
              View Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
