import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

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

const contactInfo = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
    label: 'Email',
    value: 'elle@elleverse.xyz',
    href: 'mailto:elle@elleverse.xyz',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Location',
    value: 'Available Worldwide',
    href: null,
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
    label: 'Response Time',
    value: 'Within 24 hours',
    href: null,
  },
]

const socialLinks = [
  {
    label: 'Twitter / X',
    href: 'https://twitter.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
  },
]

const subjects = [
  'AI Strategy Consulting',
  'AI Implementation',
  'AI Workshop / Training',
  'Speaking Engagement',
  'Content Collaboration',
  'General Inquiry',
]

const inputStyle = {
  background: 'rgba(13,20,40,0.8)',
  border: '1px solid rgba(124,58,237,0.25)',
  color: '#F8FAFC',
  fontFamily: "'Inter', sans-serif",
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
}

export default function Contact() {
  const sectionsRef = useIntersectionObserver()
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(null)

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const getFocusStyle = (field) =>
    focused === field
      ? { ...inputStyle, borderColor: 'rgba(124,58,237,0.7)', boxShadow: '0 0 0 3px rgba(124,58,237,0.15)' }
      : inputStyle

  return (
    <div ref={sectionsRef} style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      {/* ── HERO ── */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ backgroundColor: 'var(--color-bg-primary)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(124,58,237,0.15) 0%, transparent 70%)',
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in section-tag mx-auto w-fit">Get In Touch</div>
          <h1
            className="fade-in fade-in-delay-1 text-5xl lg:text-6xl font-bold mt-6 mb-6 leading-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Let's Start Your{' '}
            <span className="text-gradient">AI Journey</span>
          </h1>
          <p className="fade-in fade-in-delay-2 text-slate-400 text-xl leading-relaxed max-w-2xl mx-auto">
            Whether you're ready to dive in or just exploring possibilities, I'd love to hear from you. Every great transformation starts with a single conversation.
          </p>
        </div>
      </section>

      {/* ── CONTACT MAIN ── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">

            {/* Form — left 3 cols */}
            <div className="lg:col-span-3 fade-in">
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(13,20,40,0.9), rgba(10,15,30,0.95))',
                  border: '1px solid rgba(124,58,237,0.2)',
                }}
              >
                <div
                  className="h-1 w-full"
                  style={{ background: 'linear-gradient(90deg, #7C3AED, #a78bfa, #7C3AED)' }}
                />
                <div className="p-8 lg:p-10">
                  {submitted ? (
                    <div className="text-center py-12">
                      <div
                        className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                        style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.4)' }}
                      >
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                      </div>
                      <h3
                        className="text-2xl font-bold text-white mb-3"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        Message Sent!
                      </h3>
                      <p className="text-slate-400 mb-8">
                        Thanks for reaching out, {formState.name}. I'll get back to you within 24 hours.
                      </p>
                      <button
                        onClick={() => { setSubmitted(false); setFormState({ name: '', email: '', subject: '', message: '' }) }}
                        className="btn-secondary"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                      <div>
                        <h2
                          className="text-2xl font-bold text-white mb-2"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          Send Me a Message
                        </h2>
                        <p className="text-slate-500 text-sm">
                          Fill out the form and I'll respond within one business day.
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="name"
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Full Name <span style={{ color: '#a78bfa' }}>*</span>
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={formState.name}
                            onChange={handleChange}
                            onFocus={() => setFocused('name')}
                            onBlur={() => setFocused(null)}
                            placeholder="Jane Smith"
                            className="w-full px-4 py-3 rounded-lg text-sm placeholder-slate-600 outline-none"
                            style={getFocusStyle('name')}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="email"
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Email Address <span style={{ color: '#a78bfa' }}>*</span>
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formState.email}
                            onChange={handleChange}
                            onFocus={() => setFocused('email')}
                            onBlur={() => setFocused(null)}
                            placeholder="jane@company.com"
                            className="w-full px-4 py-3 rounded-lg text-sm placeholder-slate-600 outline-none"
                            style={getFocusStyle('email')}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="subject"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          What can I help you with? <span style={{ color: '#a78bfa' }}>*</span>
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          required
                          value={formState.subject}
                          onChange={handleChange}
                          onFocus={() => setFocused('subject')}
                          onBlur={() => setFocused(null)}
                          className="w-full px-4 py-3 rounded-lg text-sm outline-none appearance-none cursor-pointer"
                          style={{
                            ...getFocusStyle('subject'),
                            color: formState.subject ? '#F8FAFC' : '#64748b',
                          }}
                        >
                          <option value="" disabled>Select a topic...</option>
                          {subjects.map((s) => (
                            <option key={s} value={s} style={{ background: '#0a0f1e', color: '#F8FAFC' }}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="message"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          Message <span style={{ color: '#a78bfa' }}>*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={6}
                          value={formState.message}
                          onChange={handleChange}
                          onFocus={() => setFocused('message')}
                          onBlur={() => setFocused(null)}
                          placeholder="Tell me about your project, goals, or questions. The more context you share, the better I can help..."
                          className="w-full px-4 py-3 rounded-lg text-sm placeholder-slate-600 outline-none resize-none"
                          style={getFocusStyle('message')}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-4 flex-wrap">
                        <p className="text-slate-600 text-xs">
                          By submitting, you agree to be contacted about your inquiry.
                        </p>
                        <button type="submit" className="btn-primary px-8 py-3">
                          Send Message
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                          </svg>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>

            {/* Info — right 2 cols */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              {/* Contact info */}
              <div className="fade-in fade-in-delay-1">
                <h3
                  className="text-lg font-semibold text-white mb-6"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Contact Information
                </h3>
                <div className="flex flex-col gap-4">
                  {contactInfo.map((info) => (
                    <div
                      key={info.label}
                      className="flex items-center gap-4 p-4 rounded-xl"
                      style={{
                        background: 'rgba(13,20,40,0.6)',
                        border: '1px solid rgba(124,58,237,0.15)',
                      }}
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-violet-400 flex-shrink-0"
                        style={{ background: 'rgba(124,58,237,0.12)' }}
                      >
                        {info.icon}
                      </div>
                      <div>
                        <div className="text-slate-500 text-xs uppercase tracking-wider mb-0.5">{info.label}</div>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-white text-sm font-medium hover:text-violet-300 transition-colors duration-200"
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                          >
                            {info.value}
                          </a>
                        ) : (
                          <span
                            className="text-white text-sm font-medium"
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                          >
                            {info.value}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social links */}
              <div className="fade-in fade-in-delay-2">
                <h3
                  className="text-lg font-semibold text-white mb-6"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Follow Along
                </h3>
                <div className="flex flex-col gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-xl text-slate-400 hover:text-violet-300 transition-all duration-200 group"
                      style={{
                        background: 'rgba(13,20,40,0.6)',
                        border: '1px solid rgba(124,58,237,0.15)',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.4)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.15)' }}
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-200 group-hover:text-violet-400"
                        style={{ background: 'rgba(124,58,237,0.08)' }}
                      >
                        {social.icon}
                      </div>
                      <span
                        className="text-sm font-medium"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {social.label}
                      </span>
                      <svg
                        width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                        className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                      </svg>
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick CTA card */}
              <div
                className="fade-in fade-in-delay-3 p-6 rounded-2xl relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(91,33,182,0.1))',
                  border: '1px solid rgba(124,58,237,0.3)',
                }}
              >
                <div
                  className="absolute top-0 right-0 w-32 h-32 opacity-10"
                  style={{
                    background: 'radial-gradient(circle, rgba(124,58,237,1), transparent)',
                    filter: 'blur(20px)',
                  }}
                />
                <div className="relative">
                  <div
                    className="text-sm font-bold uppercase tracking-widest mb-3"
                    style={{ color: '#a78bfa', fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Free Discovery Call
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed mb-5">
                    Not sure where to start? Book a free 30-minute call and let's figure out the best path forward together.
                  </p>
                  <a
                    href="mailto:elle@elleverse.xyz?subject=Discovery Call Request"
                    className="btn-primary text-sm w-full justify-center"
                  >
                    Schedule a Call
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section
        className="py-24 lg:py-32"
        style={{ backgroundColor: 'var(--color-bg-secondary)' }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="fade-in section-tag mx-auto w-fit">FAQs</div>
            <h2
              className="fade-in fade-in-delay-1 text-3xl lg:text-4xl font-bold mt-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Common Questions
            </h2>
          </div>
          <div className="flex flex-col gap-5">
            {[
              {
                q: 'How quickly can we get started?',
                a: 'Most engagements kick off within 2–3 weeks of signing. I\'ll send a brief onboarding questionnaire after our discovery call to hit the ground running.',
              },
              {
                q: 'Do you work with companies outside the US?',
                a: 'Absolutely. I work with clients globally. All meetings happen via Zoom and I accommodate multiple time zones.',
              },
              {
                q: 'What industries do you specialize in?',
                a: 'I\'ve worked across healthcare, fintech, retail, SaaS, media, and professional services. AI principles translate broadly, but I\'ll always tailor my approach to your industry\'s specific context and constraints.',
              },
              {
                q: 'Do I need a technical team to work with you?',
                a: 'Not necessarily. For strategy engagements, your leadership team is enough. For implementation projects, I can help you structure and hire the right technical talent if you don\'t have it already.',
              },
            ].map((faq, i) => (
              <div
                key={faq.q}
                className={`fade-in fade-in-delay-${i + 1} p-7 rounded-xl`}
                style={{
                  background: 'rgba(13,20,40,0.7)',
                  border: '1px solid rgba(124,58,237,0.15)',
                }}
              >
                <h3
                  className="text-white font-semibold mb-3 text-base"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {faq.q}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
