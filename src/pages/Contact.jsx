import { useEffect, useRef, useState } from 'react'
import { CONTACT, SITE } from '../content'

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

function validate(fields) {
  const errors = {}
  if (!fields.name.trim()) errors.name = 'Name is required.'
  if (!fields.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!fields.subject || fields.subject === CONTACT.form.subjectOptions[0]) {
    errors.subject = 'Please select a topic.'
  }
  if (!fields.message.trim() || fields.message.trim().length < 20) {
    errors.message = 'Message must be at least 20 characters.'
  }
  return errors
}

const inputBase = {
  background: 'rgba(13,20,40,0.6)',
  color: '#f8fafc',
  borderRadius: '0.5rem',
  padding: '0.75rem 1rem',
  width: '100%',
  fontSize: '0.9rem',
  outline: 'none',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  fontFamily: 'Inter, sans-serif',
}

function FieldWrapper({ error, touched, children }) {
  return (
    <div>
      {children}
      {touched && error && (
        <p className="mt-1.5 text-xs font-medium" style={{ color: '#f87171' }}>{error}</p>
      )}
      {touched && !error && (
        <p className="mt-1.5 text-xs font-medium" style={{ color: '#34d399' }}>Looks good!</p>
      )}
    </div>
  )
}

export default function Contact() {
  const sectionsRef = useIntersectionObserver()
  const [fields, setFields] = useState({
    name: '',
    email: '',
    company: '',
    subject: CONTACT.form.subjectOptions[0],
    message: '',
  })
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const errors = validate(fields)

  function getBorder(fieldName) {
    if (!touched[fieldName]) return '1px solid rgba(124,58,237,0.25)'
    if (errors[fieldName]) return '1px solid rgba(248,113,113,0.7)'
    return '1px solid rgba(52,211,153,0.6)'
  }
  function getBoxShadow(fieldName) {
    if (!touched[fieldName]) return 'none'
    if (errors[fieldName]) return '0 0 0 1px rgba(248,113,113,0.3)'
    return '0 0 0 1px rgba(52,211,153,0.3)'
  }

  function handleChange(e) {
    setFields((f) => ({ ...f, [e.target.name]: e.target.value }))
  }
  function handleBlur(e) {
    setTouched((t) => ({ ...t, [e.target.name]: true }))
  }
  function handleSubmit(e) {
    e.preventDefault()
    const allTouched = Object.fromEntries(Object.keys(fields).map((k) => [k, true]))
    setTouched(allTouched)
    if (Object.keys(validate(fields)).length === 0) {
      setSubmitted(true)
    }
  }

  return (
    <div ref={sectionsRef} style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      {/* HERO */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(124,58,237,0.15) 0%, transparent 70%)' }}
        />
        <div className="glow-orb-1" style={{ opacity: 0.12 }} />
        <div className="glow-orb-2" style={{ opacity: 0.1 }} />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in section-tag mx-auto w-fit">{CONTACT.tag}</div>
          <h1
            className="fade-in fade-in-delay-1 text-5xl lg:text-6xl font-bold mt-6 mb-6 leading-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <span className="text-gradient">{CONTACT.headline}</span>
          </h1>
          <p className="fade-in fade-in-delay-2 text-slate-400 text-xl leading-relaxed">
            {CONTACT.subheadline}
          </p>
        </div>
      </section>

      {/* CONTACT BODY */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Info column */}
            <div className="fade-in lg:col-span-2 flex flex-col gap-8">
              {CONTACT.info.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.25)' }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: '#a78bfa' }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-slate-300 text-sm hover:text-violet-300 transition-colors">{item.value}</a>
                    ) : (
                      <p className="text-slate-300 text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Social links */}
              <div>
                <div className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#a78bfa' }}>Connect</div>
                <div className="flex gap-3">
                  {Object.entries(SITE.social).map(([platform, url]) => (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 transition-all duration-200 hover:text-violet-400 hover:scale-110 capitalize text-xs font-bold"
                      style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)' }}
                      aria-label={platform}
                    >
                      {platform.charAt(0).toUpperCase()}
                    </a>
                  ))}
                </div>
              </div>

              {/* Trust note */}
              <div
                className="p-5 rounded-xl"
                style={{ background: 'rgba(124,58,237,0.07)', border: '1px solid rgba(124,58,237,0.15)' }}
              >
                <p className="text-slate-400 text-sm leading-relaxed">
                  <span className="text-violet-300 font-semibold">Every inquiry is personally reviewed.</span>{' '}
                  I respond to all messages within 24 hours, and I only take on projects where I can genuinely move the needle.
                </p>
              </div>
            </div>

            {/* Form column */}
            <div className="fade-in fade-in-delay-1 lg:col-span-3">
              {submitted ? (
                <div
                  className="glass-card text-center py-16"
                >
                  <div className="text-4xl mb-6">✓</div>
                  <h2
                    className="text-2xl font-bold text-white mb-3"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Message Sent!
                  </h2>
                  <p className="text-slate-400 leading-relaxed max-w-sm mx-auto">
                    {CONTACT.form.successMessage}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass-card flex flex-col gap-6" noValidate>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <FieldWrapper error={errors.name} touched={touched.name}>
                      <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#a78bfa' }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={fields.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder={CONTACT.form.namePlaceholder}
                        style={{ ...inputBase, border: getBorder('name'), boxShadow: getBoxShadow('name') }}
                      />
                    </FieldWrapper>

                    {/* Email */}
                    <FieldWrapper error={errors.email} touched={touched.email}>
                      <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#a78bfa' }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={fields.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder={CONTACT.form.emailPlaceholder}
                        style={{ ...inputBase, border: getBorder('email'), boxShadow: getBoxShadow('email') }}
                      />
                    </FieldWrapper>
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#a78bfa' }}>
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={fields.company}
                      onChange={handleChange}
                      placeholder={CONTACT.form.companyPlaceholder}
                      style={{ ...inputBase, border: '1px solid rgba(124,58,237,0.25)' }}
                    />
                  </div>

                  {/* Subject */}
                  <FieldWrapper error={errors.subject} touched={touched.subject}>
                    <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#a78bfa' }}>
                      Topic *
                    </label>
                    <select
                      name="subject"
                      value={fields.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      style={{ ...inputBase, border: getBorder('subject'), boxShadow: getBoxShadow('subject') }}
                    >
                      {CONTACT.form.subjectOptions.map((opt) => (
                        <option key={opt} value={opt} style={{ background: '#0d1428' }}>{opt}</option>
                      ))}
                    </select>
                  </FieldWrapper>

                  {/* Message */}
                  <FieldWrapper error={errors.message} touched={touched.message}>
                    <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#a78bfa' }}>
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={fields.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      rows={6}
                      placeholder={CONTACT.form.messagePlaceholder}
                      style={{ ...inputBase, border: getBorder('message'), boxShadow: getBoxShadow('message'), resize: 'vertical' }}
                    />
                  </FieldWrapper>

                  <button
                    type="submit"
                    className="btn-primary-glow w-full justify-center text-base py-4"
                  >
                    {CONTACT.form.submitLabel}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
