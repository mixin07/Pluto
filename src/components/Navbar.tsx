import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPlanet?: string;
  scrollProgress?: number;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPlanet, scrollProgress = 0 }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'WORK', href: '#work' },
    { label: 'SERVICES', href: '#services' },
    { label: 'PHILOSOPHY', href: '#orbital-section' },
    { label: 'COMMUNITY', href: '#community' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      {/* Fixed Top Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-300 ${
          scrolled
            ? 'bg-[#E4E3DF]/95 backdrop-blur-md border-b border-[#1B1F3B]/10 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 text-[#1B1F3B] font-extrabold tracking-tight text-2xl font-space"
          >
            <span>PLUTO</span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-space font-bold tracking-widest text-[#1B1F3B] hover:opacity-60 transition-opacity uppercase"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#1B1F3B]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Fixed Right Edge Mint/Teal Accent Tab (Exact match to reference "W. Honors" tab) */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center justify-center bg-[#A9D9D4] text-[#1B1F3B] font-space font-bold text-[10px] py-6 px-2 rounded-l-md shadow-md side-accent-tab tracking-widest uppercase">
        <span className="text-xs font-black mb-1">PLUTO</span>
        <span className="opacity-75">{Math.round(scrollProgress * 100)}%</span>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#E4E3DF] flex flex-col justify-center px-8 md:hidden">
          <div className="flex flex-col gap-8 text-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-space font-bold tracking-widest text-[#1B1F3B] uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
};
