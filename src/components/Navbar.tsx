import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ThemeSwitcher } from './ui/ThemeSwitcher';
import { MagneticButton } from './ui/MagneticButton';

const NAV_LINKS = [
  { label: 'SERVICES', id: 'services' },
  { label: 'MISSION', id: 'mission' },
  { label: 'WORK', id: 'work' },
  { label: 'PEOPLE', id: 'people' },
  { label: 'PROCESS', id: 'process' },
  { label: 'PRICING', id: 'pricing' },
] as const;

const SECTION_IDS = ['contact', ...NAV_LINKS.map((l) => l.id)];

export const Navbar: React.FC = () => {
  const [showNavbar, setShowNavbar] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { theme } = useTheme();
  const contactBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sy = window.scrollY;
      setShowNavbar(sy > window.innerHeight * 0.5);
      setScrolled(sy > 60);

      const reversed = [...SECTION_IDS];
      for (const id of reversed) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      setMobileMenuOpen(false);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
    [],
  );

  const isDark = theme !== 'orbit-light' && theme !== 'solar';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          showNavbar ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        {/* Outer wrapper — holds glass bg + shimmer */}
        <div
          className="relative transition-all duration-500 ease-out"
          style={{
            backgroundColor: scrolled
              ? isDark
                ? 'rgba(10,12,20,0.82)'
                : 'rgba(247,245,240,0.82)'
              : isDark
                ? 'rgba(10,12,20,0.35)'
                : 'rgba(247,245,240,0.35)',
            backdropFilter: scrolled ? 'blur(20px) saturate(1.2)' : 'blur(14px) saturate(1.1)',
            WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(1.2)' : 'blur(14px) saturate(1.1)',
            borderBottom: scrolled
              ? `1px solid ${isDark ? 'rgba(240,237,230,0.08)' : 'rgba(23,23,23,0.08)'}`
              : '1px solid transparent',
            boxShadow: scrolled
              ? isDark
                ? '0 1px 24px rgba(0,0,0,0.25), 0 0 48px rgba(86,150,199,0.04)'
                : '0 1px 24px rgba(0,0,0,0.06), 0 0 48px rgba(195,74,54,0.03)'
              : 'none',
          }}
        >
          {/* Shimmer light — ambient moving blue glow */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ opacity: isDark ? 0.06 : 0.035 }}
            aria-hidden
          >
            <div
              className="absolute top-0 h-full w-1/3"
              style={{
                background:
                  'radial-gradient(ellipse 100% 60% at 50% 50%, var(--accent) 0%, transparent 70%)',
                filter: 'blur(32px)',
                animation: 'nav-shimmer 10s ease-in-out infinite',
              }}
            />
          </div>

          {/* Dark radial glow behind nav — subtle blue accent */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: isDark
                ? 'radial-gradient(ellipse 60% 120% at 50% 0%, rgba(86,150,199,0.04) 0%, transparent 70%)'
                : 'radial-gradient(ellipse 60% 120% at 50% 0%, rgba(195,74,54,0.03) 0%, transparent 70%)',
            }}
            aria-hidden
          />

          {/* Inner content */}
          <div className="h-14 sm:h-16 relative z-10">
            <div className="w-full max-w-[85rem] mx-auto h-full px-6 sm:px-10 md:px-14 flex items-center justify-between">
              {/* Logo */}
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="font-sans font-semibold tracking-tight text-[1.5rem] cursor-pointer shrink-0 leading-none"
              >
                <span style={{ color: 'var(--text)' }}>pluto</span>
                <span style={{ color: 'var(--accent)' }}>.</span>
              </button>

              {/* Desktop Nav */}
              <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => scrollToSection(link.id)}
                      className={`nav-link text-[0.8125rem] font-space font-medium tracking-wide transition-colors duration-300 ${
                        isActive ? 'nav-active' : ''
                      }`}
                      style={{
                        color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                      }}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </nav>

              {/* Right Side */}
              <div className="hidden lg:flex items-center gap-3 shrink-0">
                <ThemeSwitcher />
                <MagneticButton strength={0.2}>
                  <button
                    ref={contactBtnRef}
                    onClick={() => scrollToSection('contact')}
                    className="nav-contact-btn"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.625rem',
                      padding: '0.75rem 1.75rem',
                      borderRadius: '100px',
                      backgroundColor: 'var(--accent)',
                      color: '#fff',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 600,
                      fontSize: '0.75rem',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase' as const,
                      border: 'none',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap' as const,
                      textDecoration: 'none',
                      transition:
                        'background-color 0.35s var(--ease-out-expo), transform 0.35s var(--ease-out-expo), box-shadow 0.35s var(--ease-out-expo)',
                    }}
                  >
                    <span>CONTACT</span>
                    <div
                      className="btn-arrow"
                      style={{
                        width: '1.25rem',
                        height: '1.25rem',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition:
                          'background 0.35s var(--ease-out-expo), transform 0.35s var(--ease-out-expo)',
                      }}
                    >
                      <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                    </div>
                  </button>
                </MagneticButton>
              </div>

              {/* Mobile Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 transition-colors cursor-pointer"
                style={{ color: 'var(--text)' }}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {showNavbar && mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 backdrop-blur-2xl flex flex-col justify-center items-center px-8 lg:hidden animate-fadeIn"
          style={{ background: 'var(--bg)' }}
        >
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="font-sans font-semibold tracking-tight text-[1.875rem] leading-none mb-2">
              <span style={{ color: 'var(--text)' }}>pluto</span>
              <span style={{ color: 'var(--accent)' }}>.</span>
            </div>
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-xl font-space font-semibold tracking-wide cursor-pointer transition-colors"
                style={{
                  color:
                    activeSection === link.id ? 'var(--accent)' : 'var(--text)',
                }}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-6 flex flex-col items-center gap-4">
              <ThemeSwitcher />
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-primary"
              >
                <span>CONTACT</span>
                <div className="btn-arrow">
                  <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navbar hover styles — scoped to this component */}
      <style>{`
        .nav-contact-btn:hover {
          background-color: var(--accent-hover) !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px var(--glow);
        }
        .nav-contact-btn:hover .btn-arrow {
          background: rgba(255,255,255,0.3);
          transform: translate(1px, -1px) rotate(-15deg);
        }
      `}</style>
    </>
  );
};
