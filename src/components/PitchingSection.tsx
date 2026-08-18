import React from 'react';
import { ArrowUpRight, Code2, Palette, Users } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';

export const PitchingSection: React.FC = () => {
  const pitchCards = [
    {
      num: '01',
      tag: 'DEVELOPMENT & CODE',
      title: 'WEBSITES & WEB APPS',
      desc: 'Bespoke web applications, high-performance canvas engines, and tailored digital platforms engineered from scratch.',
      icon: Code2,
      bg: 'bg-white',
      textColor: 'text-[#1B1F3B]',
      border: 'border-2 border-[#1B1F3B]/10',
    },
    {
      num: '02',
      tag: 'DESIGN & IDENTITY',
      title: 'CREATIVE DESIGN & BRANDING',
      desc: 'UI/UX systems, kinetic typography, 3D motion graphics, and editorial digital identities that command global recognition.',
      icon: Palette,
      bg: 'bg-[#10143A]',
      textColor: 'text-white',
      border: 'border-2 border-white/10',
    },
    {
      num: '03',
      tag: 'COMMUNITY & PARTNERSHIP',
      title: 'OPEN COLLABORATION GUILD',
      desc: 'A collective of developers, designers, and creators orbiting around ambitious client visions to build without limits.',
      icon: Users,
      bg: 'bg-white',
      textColor: 'text-[#1B1F3B]',
      border: 'border-2 border-[#1B1F3B]/10',
    },
  ];

  return (
    <section className="w-full relative py-36 sm:py-44 bg-[#E4E3DF] text-[#1B1F3B] border-t border-[#1B1F3B]/10 flex flex-col items-center justify-center">
      <div className="w-full max-w-6xl mx-auto px-6 flex flex-col items-center">
        {/* Centered Section Header */}
        <div className="w-full max-w-4xl mx-auto text-center flex flex-col items-center mb-20">


          <AnimatedText
            as="h2"
            text="HOW WE BUILD TOGETHER."
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold font-space tracking-tight text-[#1B1F3B] uppercase leading-none text-center"
            delayStep={50}
          />

          <ScrollReveal delay={200}>
            <p className="text-lg sm:text-xl md:text-2xl font-jakarta font-medium text-[#1B1F3B]/75 mt-8 text-center leading-relaxed max-w-2xl">
              Flexible collaboration structures designed for visionary founders, startups, and creative brands.
            </p>
          </ScrollReveal>
        </div>

        {/* 3 Major Visual Cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8">
          {pitchCards.map((card, idx) => {
            const Icon = card.icon;
            const isDark = card.textColor === 'text-white';
            return (
              <ScrollReveal key={card.num} delay={idx * 150} className="h-full">
                <div
                  className={`h-full p-8 sm:p-10 rounded-3xl ${card.bg} ${card.textColor} ${card.border} shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between group relative overflow-hidden`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span className="text-xs font-mono font-bold opacity-40 group-hover:opacity-100 transition-opacity">
                        {card.num}
                      </span>
                      <div className={`w-10 h-10 rounded-xl ${isDark ? 'bg-white/10 text-[#A9D9D4]' : 'bg-[#1B1F3B]/5 text-[#1B1F3B]'} flex items-center justify-center`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <span className={`text-[10px] font-mono font-bold tracking-widest uppercase block mb-3 ${isDark ? 'text-[#A9D9D4]' : 'text-[#1B1F3B]/60'}`}>
                      {card.tag}
                    </span>

                    <h3 className="text-2xl font-extrabold font-space uppercase tracking-tight mb-4">
                      {card.title}
                    </h3>

                    <p className={`text-sm font-jakarta leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#1B1F3B]/75'}`}>
                      {card.desc}
                    </p>
                  </div>

                  {/* Two Action Buttons Only: EXPLORE PROJECTS & CONTACT US */}
                  <div className="pt-8 mt-8 border-t border-current/15 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <a
                      href="#work"
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full border ${isDark ? 'border-white/30 text-white hover:bg-white hover:text-[#10143A]' : 'border-[#1B1F3B]/20 text-[#1B1F3B] hover:bg-[#1B1F3B] hover:text-white'} text-[10px] font-space font-bold uppercase tracking-wider transition-all`}
                    >
                      <span>EXPLORE PROJECTS</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </a>

                    <a
                      href="#contact"
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full ${isDark ? 'bg-[#A9D9D4] text-[#10143A] hover:bg-white' : 'bg-[#1B1F3B] text-white hover:bg-[#0F1226]'} text-[10px] font-space font-bold uppercase tracking-wider transition-all shadow-sm`}
                    >
                      <span>CONTACT US</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
