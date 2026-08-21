import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { StarField } from './space/StarField';

export const FooterSection: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="overflow-hidden relative"
            style={{ background: 'var(--card-dark-bg)', color: 'var(--card-dark-text)',
                     padding: 'clamp(2rem, 4vw, 3rem) 0' }}>
      {/* Star field background */}
      <StarField count={50} className="opacity-40" />

      {/* Nebula glow */}
      <div className="glow-orb w-[600px] h-[400px] left-1/2 bottom-0 -translate-x-1/2"
           style={{ background: 'var(--accent)', opacity: 0.04 }} />

      {/* Orbit rings decoration */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="orbit-ring w-[800px] h-[800px] opacity-[0.03]"
             style={{ animationDuration: '80s' }} />
      </div>

      <div className="section-container relative z-10">
        {/* Top — Brand statement */}
        <div className="mb-8 lg:mb-10 text-center">
          <h2 className="font-space font-bold uppercase leading-[1.08] mb-4"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', letterSpacing: '-0.03em', color: 'var(--card-dark-text)' }}>
            LET'S BUILD SOMETHING GREAT.
          </h2>
          <p className="text-[0.625rem] font-mono tracking-[0.18em] uppercase"
             style={{ color: 'rgba(247,245,240,0.25)' }}>
            TURNING IDEAS INTO DIGITAL EXPERIENCES.
          </p>
        </div>

        {/* Middle — Navigation + Connect */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-6 lg:mb-8">
          <div>
            <span className="text-[0.5625rem] font-mono tracking-widest uppercase block mb-4"
                  style={{ color: 'rgba(247,245,240,0.2)' }}>
              NAVIGATION
            </span>
            <div className="space-y-2.5">
              {[
                { label: 'Services', id: 'services' },
                { label: 'Mission', id: 'mission' },
                { label: 'Work', id: 'work' },
                { label: 'People', id: 'people' },
                { label: 'Contact', id: 'contact' },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block text-[0.875rem] font-jakarta transition-colors cursor-pointer"
                  style={{ color: 'rgba(247,245,240,0.5)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(247,245,240,0.5)'}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[0.5625rem] font-mono tracking-widest uppercase block mb-4"
                  style={{ color: 'rgba(247,245,240,0.2)' }}>
              CONNECT
            </span>
            <div className="space-y-2.5">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-1.5 text-[0.875rem] font-jakarta transition-colors"
                 style={{ color: 'rgba(247,245,240,0.5)' }}
                 onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                 onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(247,245,240,0.5)'}>
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 stroke-[2]" />
              </a>
              <br />
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-1.5 text-[0.875rem] font-jakarta transition-colors"
                 style={{ color: 'rgba(247,245,240,0.5)' }}
                 onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                 onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(247,245,240,0.5)'}>
                <span>Instagram</span>
                <ArrowUpRight className="w-3 h-3 stroke-[2]" />
              </a>
              <br />
              <a href="mailto:startwithpluto@gmail.com"
                 className="inline-flex items-center gap-1.5 text-[0.875rem] font-jakarta transition-colors"
                 style={{ color: 'rgba(247,245,240,0.5)' }}
                 onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                 onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(247,245,240,0.5)'}>
                <span>Email</span>
                <ArrowUpRight className="w-3 h-3 stroke-[2]" />
              </a>
            </div>
          </div>

          <div>
            <span className="text-[0.5625rem] font-mono tracking-widest uppercase block mb-4"
                  style={{ color: 'rgba(247,245,240,0.2)' }}>
              STUDIO
            </span>
            <p className="text-[0.8125rem] font-jakarta leading-[1.6]"
               style={{ color: 'rgba(247,245,240,0.35)' }}>
              A creative digital studio building high-performance websites, web applications, and digital brands.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[0.625rem] font-mono tracking-widest uppercase"
             style={{ borderTop: '1px solid rgba(247,245,240,0.06)', color: 'rgba(247,245,240,0.2)' }}>
          <p>© 2026 PLUTO. ALL RIGHTS RESERVED.</p>
          <p>CREATE. COLLABORATE. GROW.</p>
        </div>
      </div>
    </footer>
  );
};
