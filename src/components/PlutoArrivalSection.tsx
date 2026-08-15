import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const PlutoArrivalSection: React.FC = () => {
  return (
    <section className="relative py-36 bg-[#10143A] text-white overflow-hidden flex flex-col justify-center items-center border-t border-white/10">
      <div className="max-w-5xl mx-auto px-6 text-center z-10">
        <h2 className="text-6xl sm:text-8xl md:text-9xl font-extrabold font-space tracking-tight text-white uppercase leading-none">
          WELCOME TO PLUTO
        </h2>

        <p className="text-xl sm:text-3xl font-space font-medium text-slate-300 uppercase tracking-wide mt-6">
          LET'S BUILD SOMETHING OUT OF THIS WORLD.
        </p>

        {/* CTAs (Matching exact prompt rules: solid white pill vs ghost/outline pill) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
          <a href="#contact" className="btn-pill-white">
            <span>START A PROJECT</span>
            <div className="icon-badge">
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </div>
          </a>

          <a
            href="#work"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/40 text-white font-space font-bold text-xs tracking-widest uppercase hover:bg-white hover:text-[#10143A] transition-all"
          >
            <span>EXPLORE OUR WORK</span>
          </a>
        </div>
      </div>
    </section>
  );
};
