import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const FooterSection: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-[#E4E3DF] text-[#10143A] border-t-2 border-[#10143A]/15 py-24 sm:py-32 relative overflow-hidden">
      <div className="w-full max-w-[90rem] mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          
          {/* Brand Heading (Left Column: YOU'VE REACHED PLUTO.) */}
          <div className="md:col-span-6 flex flex-col justify-between pr-0 lg:pr-8">
            <div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-extrabold font-space tracking-tight text-[#10143A] uppercase leading-[0.95] mb-6">
                YOU'VE REACHED PLUTO.
              </h2>
              <p className="text-xs sm:text-sm font-mono font-bold tracking-[0.25em] text-[#10143A]/70 uppercase">
                MADE BEYOND THE ORDINARY.
              </p>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-3 flex flex-col space-y-4">
            <span className="text-xs font-mono font-extrabold text-[#10143A]/50 uppercase tracking-widest mb-2 block">
              NAVIGATION
            </span>
            <button
              onClick={() => scrollToSection('mission')}
              className="text-lg sm:text-xl font-space font-extrabold text-[#10143A] uppercase tracking-wide hover:text-[#C5E838] hover:translate-x-2 transition-all text-left cursor-pointer"
            >
              ABOUT
            </button>
            <button
              onClick={() => scrollToSection('work')}
              className="text-lg sm:text-xl font-space font-extrabold text-[#10143A] uppercase tracking-wide hover:text-[#C5E838] hover:translate-x-2 transition-all text-left cursor-pointer"
            >
              WORK
            </button>
            <button
              onClick={() => scrollToSection('people')}
              className="text-lg sm:text-xl font-space font-extrabold text-[#10143A] uppercase tracking-wide hover:text-[#C5E838] hover:translate-x-2 transition-all text-left cursor-pointer"
            >
              PEOPLE
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-lg sm:text-xl font-space font-extrabold text-[#10143A] uppercase tracking-wide hover:text-[#C5E838] hover:translate-x-2 transition-all text-left cursor-pointer"
            >
              CONTACT
            </button>
          </div>

          {/* Connect / Social Links Column */}
          <div className="md:col-span-3 flex flex-col space-y-4">
            <span className="text-xs font-mono font-extrabold text-[#10143A]/50 uppercase tracking-widest mb-2 block">
              CONNECT
            </span>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-lg sm:text-xl font-space font-extrabold text-[#10143A] uppercase tracking-wide hover:text-[#C5E838] hover:translate-x-2 transition-all"
            >
              <span>LINKEDIN</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-lg sm:text-xl font-space font-extrabold text-[#10143A] uppercase tracking-wide hover:text-[#C5E838] hover:translate-x-2 transition-all"
            >
              <span>INSTAGRAM</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </a>
            <a
              href="mailto:hello@pluto.community"
              className="inline-flex items-center gap-2 text-lg sm:text-xl font-space font-extrabold text-[#10143A] uppercase tracking-wide hover:text-[#C5E838] hover:translate-x-2 transition-all"
            >
              <span>EMAIL</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>

        </div>

        {/* Bottom Copyright Bar on a Single Line */}
        <div className="pt-8 border-t-2 border-[#10143A]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono font-extrabold text-[#10143A]/70 uppercase tracking-widest">
          <p>© 2026 PLUTO. ALL RIGHTS RESERVED.</p>
          <p>MADE BEYOND THE ORDINARY.</p>
        </div>

      </div>
    </footer>
  );
};
