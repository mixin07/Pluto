import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Phone, MapPin, Mail, CheckCircle, ArrowUpRight, Loader2 } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';

const SERVICE_OPTIONS = [
  'Website Design',
  'Website Development',
  'UI/UX Design',
  'E-commerce Website',
  'Web Application',
  'Branding & Design',
  'Custom Project',
];

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Website Design',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  const formCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = formCardRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.style.transform = 'scale(1) translateY(0)';
      el.style.opacity = '1';
      return;
    }

    el.style.opacity = '0.35';
    el.style.transform = 'scale(0.83) translateY(60px)';
    el.style.willChange = 'transform, opacity';
    el.style.transition = 'none';

    let raf: number;

    const tick = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.9;
      const end = vh * 0.2;
      const raw = (start - rect.top) / (start - end);
      const t = Math.max(0, Math.min(1, raw));

      const eased = t * t * (3 - 2 * t);
      const scale = 0.83 + (1 - 0.83) * eased;
      const opacity = 0.35 + (1 - 0.35) * eased;
      const y = 60 * (1 - eased);

      el.style.transform = `scale(${scale}) translateY(${y}px)`;
      el.style.opacity = String(opacity);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !formData.name || !formData.email) return;

    setSubmitting(true);
    setError(false);

    if (!FORMSPREE_ENDPOINT) {
      setSubmitting(false);
      setError(true);
      return;
    }

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          service: formData.service,
          message: formData.message,
          _subject: `New Pluto Project Inquiry — ${formData.service}`,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', service: 'Website Design', message: '' });
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }, [formData, submitting]);

  return (
    <section
      id="contact"
      className="section-editorial overflow-hidden relative"
      style={{ backgroundColor: 'var(--bg)', paddingTop: 'clamp(2rem, 4vw, 3rem)', paddingBottom: 'clamp(3rem, 7vw, 7rem)' }}
    >
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mb-12 lg:mb-16">
          <ScrollReveal delay={0}>
            <div className="section-label mb-6">
              <span className="label-num">08</span>
              <span className="label-divider" />
              <span>CONTACT</span>
            </div>
          </ScrollReveal>

          <AnimatedText
            as="h2"
            text="Let's build something worth remembering."
            className="font-space font-bold leading-[1.12]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em', color: 'var(--text)' }}
            delayStep={45}
          />
        </div>

        {/* Two-column: details + form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

          {/* Left — Contact details */}
          <div className="lg:col-span-5">
            <ScrollReveal delay={150}>
              <p className="text-[1rem] font-jakarta leading-[1.65] mb-8"
                 style={{ color: 'var(--text-secondary)' }}>
                You have the idea. We have the people, creativity and technology to help bring it to life. Tell us what you're thinking. Big idea, small idea or something you haven't figured out yet — let's talk.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                       style={{ background: 'var(--text)', color: 'var(--bg)' }}>
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[0.875rem] font-jakarta font-medium"
                        style={{ color: 'var(--text)' }}>
                    +1 (800) 555-PLUTO
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                       style={{ background: 'var(--text)', color: 'var(--bg)' }}>
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[0.875rem] font-jakarta font-medium"
                        style={{ color: 'var(--text)' }}>
                    Chennai, Tamil Nadu, India
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                       style={{ background: 'var(--accent)', color: 'white' }}>
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[0.875rem] font-jakarta font-medium"
                        style={{ color: 'var(--accent)' }}>
                    startwithpluto@gmail.com
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right — Form with Scroll Expand */}
          <div className="lg:col-span-7">
            <div
              ref={formCardRef}
              className="rounded-[14px] p-7 sm:p-8 shadow-xl relative"
              style={{
                background: 'var(--card-dark-bg)',
                color: 'var(--card-dark-text)',
                border: '1px solid rgba(95,168,224,0.12)',
                transformOrigin: 'center bottom',
              }}
            >
                {/* Nebula glow inside form */}
                <div className="absolute inset-0 opacity-10 pointer-events-none"
                     style={{ background: 'radial-gradient(ellipse at bottom left, var(--accent) 0%, transparent 60%)' }} />

                {submitted ? (
                  <div className="py-14 text-center flex flex-col items-center justify-center animate-fadeIn relative z-10">
                    <div className="w-12 h-12 rounded-full text-white flex items-center justify-center mb-5"
                         style={{ background: 'var(--accent)' }}>
                      <CheckCircle className="w-6 h-6 stroke-[2]" />
                    </div>
                    <h3 className="text-[1.25rem] font-space font-bold uppercase mb-3 tracking-tight"
                        style={{ color: 'var(--card-dark-text)' }}>
                      MESSAGE SENT!
                    </h3>
                    <p className="text-[0.8125rem] font-jakarta max-w-sm leading-relaxed mb-7"
                       style={{ color: 'rgba(247,245,240,0.5)' }}>
                      Thanks! Your message has been sent. We'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setError(false);
                      }}
                      className="text-[0.6875rem] font-mono font-medium uppercase tracking-widest border-b transition-opacity hover:opacity-75 cursor-pointer"
                      style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}
                    >
                      SEND ANOTHER MESSAGE
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 relative z-10">

                    <div className="flex flex-col space-y-1.5">
                      <label className="text-[0.625rem] font-space font-semibold uppercase tracking-wider"
                             style={{ color: 'rgba(247,245,240,0.4)' }}>
                        Your name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Full Name"
                        className="w-full px-4 py-3 rounded-[10px] text-[0.875rem] font-jakarta font-medium placeholder-[#9A958E] focus:outline-none transition-all"
                        style={{
                          background: 'var(--surface)',
                          border: '1px solid var(--border)',
                          color: 'var(--text)',
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                      />
                    </div>

                    <div className="flex flex-col space-y-1.5">
                      <label className="text-[0.625rem] font-space font-semibold uppercase tracking-wider"
                             style={{ color: 'rgba(247,245,240,0.4)' }}>
                        Your email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-[10px] text-[0.875rem] font-jakarta font-medium placeholder-[#9A958E] focus:outline-none transition-all"
                        style={{
                          background: 'var(--surface)',
                          border: '1px solid var(--border)',
                          color: 'var(--text)',
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                      />
                    </div>

                    <div className="flex flex-col space-y-1.5">
                      <label className="text-[0.625rem] font-space font-semibold uppercase tracking-wider"
                             style={{ color: 'rgba(247,245,240,0.4)' }}>
                        Services
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-[10px] text-[0.875rem] font-jakarta font-medium focus:outline-none transition-all cursor-pointer"
                        style={{
                          background: 'var(--surface)',
                          border: '1px solid var(--border)',
                          color: 'var(--text)',
                        }}
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col space-y-1.5">
                      <label className="text-[0.625rem] font-space font-semibold uppercase tracking-wider"
                             style={{ color: 'rgba(247,245,240,0.4)' }}>
                        Tell us about your project
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Brief overview of your goals..."
                        className="w-full px-4 py-3 rounded-[10px] text-[0.875rem] font-jakarta font-medium placeholder-[#9A958E] focus:outline-none transition-all resize-none"
                        style={{
                          background: 'var(--surface)',
                          border: '1px solid var(--border)',
                          color: 'var(--text)',
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                      />
                    </div>

                    {error && (
                      <p className="text-[0.8125rem] font-jakarta" style={{ color: '#e57373' }}>
                        Something went wrong. Please try again.
                      </p>
                    )}

                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn-primary"
                        style={{ opacity: submitting ? 0.7 : 1, cursor: submitting ? 'not-allowed' : 'pointer' }}
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-3 h-3 animate-spin" />
                            <span>SUBMITTING...</span>
                          </>
                        ) : (
                          <>
                            <span>SUBMIT</span>
                            <div className="btn-arrow">
                              <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                            </div>
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                )}
              </div>
            </div>
          </div>

        </div>
    </section>
  );
};
