import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#10143A] text-white py-16 border-t border-white/10 flex flex-col items-center justify-center">
      <div className="w-full max-w-6xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Logo & Tagline */}
        <div className="mb-8">
          <span className="text-3xl sm:text-4xl font-extrabold font-space tracking-tight text-white block">
            PLUTO
          </span>
          <span className="text-xs font-mono font-bold tracking-widest text-[#A9D9D4] uppercase mt-2 block">
            Made Beyond the Ordinary.
          </span>
        </div>

        {/* Quick Navigation Links */}
        <nav className="flex flex-wrap items-center justify-center gap-8 text-xs font-space font-bold tracking-widest uppercase mb-8">
          <a href="#about" className="hover:text-[#A9D9D4] transition-colors">
            About
          </a>
          <a href="#services" className="hover:text-[#A9D9D4] transition-colors">
            Services
          </a>
          <a href="#work" className="hover:text-[#A9D9D4] transition-colors">
            Work
          </a>
          <a href="#people" className="hover:text-[#A9D9D4] transition-colors">
            People
          </a>
          <a href="#contact" className="hover:text-[#A9D9D4] transition-colors">
            Enquiry
          </a>
        </nav>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-8 text-xs font-mono font-bold tracking-widest uppercase text-slate-300 mb-10">
          <a
            href="https://linkedin.com/company/pluto-studio"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://instagram.com/pluto.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Instagram
          </a>
          <a
            href="mailto:startwithpluto@gmail.com"
            className="hover:text-white transition-colors"
          >
            Email
          </a>
        </div>

        {/* Bottom Copyright */}
        <div className="w-full pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-400">
          <span>© 2026 PLUTO. All rights reserved.</span>
          <span>CREATE. COLLABORATE. GROW.</span>
        </div>
      </div>
    </footer>
  );
};
