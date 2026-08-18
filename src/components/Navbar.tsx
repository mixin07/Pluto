import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [showNavbar, setShowNavbar] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show navbar past the top space canvas threshold
      const threshold = window.innerHeight * 0.75;
      setShowNavbar(window.scrollY > threshold);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'SERVICES', id: 'services' },
    { label: 'MISSION', id: 'mission' },
    { label: 'WORK', id: 'work' },
    { label: 'PEOPLE', id: 'people' },
    { label: 'PROCESS', id: 'process' },
    { label: 'PRICING', id: 'pricing' },
  ];

  return (
    <>
      {/* Sticky Drop-down Navbar on Scroll */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-22 sm:h-24 bg-[#10143A]/98 backdrop-blur-xl border-b border-white/10 shadow-2xl transition-transform duration-500 ease-out ${
          showNavbar ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="w-full max-w-[94rem] mx-auto h-full px-8 sm:px-16 md:px-20 flex items-center justify-between">
          
          {/* Brand Logo - Clean PLUTO (Moved slightly right for perfect visibility) */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-white font-extrabold tracking-widest text-2xl sm:text-3xl font-space hover:text-[#C5E838] transition-colors group cursor-pointer shrink-0"
          >
            <span className="drop-shadow-md">PLUTO</span>
          </button>

          {/* Bold High-Contrast Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-10">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.id)}
                className="text-xs sm:text-sm font-space font-extrabold tracking-widest text-slate-100 hover:text-[#C5E838] transition-colors uppercase cursor-pointer drop-shadow-sm"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Far Right Action Button: Bigger CONTACT US ↗ */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-4 px-8 py-3.5 sm:px-9 sm:py-4 rounded-full bg-white text-[#10143A] font-space font-extrabold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#C5E838] hover:shadow-2xl transition-all duration-300 group cursor-pointer active:scale-95 shadow-xl"
            >
              <span>CONTACT US</span>
              <div className="w-8 h-8 rounded-full bg-[#10143A] text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                <ArrowUpRight className="w-4 h-4 text-white stroke-[2.5]" />
              </div>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-[#C5E838] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>

        </div>
      </header>

      {/* Mobile Drawer */}
      {showNavbar && mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#10143A]/98 backdrop-blur-2xl flex flex-col justify-center px-8 lg:hidden animate-fadeIn">
          <div className="flex flex-col gap-6 text-center">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.id)}
                className="text-2xl sm:text-3xl font-space font-extrabold tracking-widest text-white hover:text-[#C5E838] uppercase cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-6">
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#C5E838] text-[#10143A] font-space font-extrabold text-sm uppercase tracking-wider shadow-xl"
              >
                <span>CONTACT US</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
