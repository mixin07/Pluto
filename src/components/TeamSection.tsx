import React, { useRef, useState, useEffect } from 'react';
import { Sparkles, Terminal, Palette, Layers, ArrowLeft, ArrowRight } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/teamData';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';

interface Founder {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  icon: React.ElementType;
  accentBadgeBg: string;
  accentBadgeText: string;
}

export const TeamSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const founders: Founder[] = [
    {
      id: '01',
      name: 'ALEX VANCE',
      role: 'CO-FOUNDER & CTO',
      bio: 'Systems Architect & Real-Time WebGL Engine Pioneer leading technical excellence at PLUTO.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
      icon: Terminal,
      accentBadgeBg: 'bg-[#10143A] text-white',
      accentBadgeText: 'CO-FOUNDER & CTO',
    },
    {
      id: '02',
      name: 'ELENA ROSTOVA',
      role: 'CO-FOUNDER & CDO',
      bio: 'Chief Design Officer & Kinetic Editorial Director shaping bespoke visual identities.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
      icon: Palette,
      accentBadgeBg: 'bg-[#C5E838] text-[#10143A]',
      accentBadgeText: 'CO-FOUNDER & CDO',
    },
    {
      id: '03',
      name: 'MARCUS CHEN',
      role: 'CO-FOUNDER & CPO',
      bio: 'Chief Product Officer & Spatial UX Strategist engineering products beyond ordinary limits.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop',
      icon: Layers,
      accentBadgeBg: 'bg-white text-[#10143A] border border-[#10143A]/15',
      accentBadgeText: 'CO-FOUNDER & CPO',
    },
  ];

  // Silky 60FPS continuous auto-scrolling ticker with pause-on-hover
  useEffect(() => {
    let animationFrameId: number;

    const animateScroll = () => {
      const container = scrollContainerRef.current;
      if (container && !isPaused) {
        if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 5) {
          container.scrollLeft = 0;
        } else {
          container.scrollLeft += 1.2;
        }
      }
      animationFrameId = requestAnimationFrame(animateScroll);
    };

    animationFrameId = requestAnimationFrame(animateScroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  const handleScrollLeft = () => {
    setIsPaused(true);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
    setTimeout(() => setIsPaused(false), 2000);
  };

  const handleScrollRight = () => {
    setIsPaused(true);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
    setTimeout(() => setIsPaused(false), 2000);
  };

  return (
    <section
      id="people"
      className="w-full relative py-32 sm:py-48 bg-[#E4E3DF] text-[#1B1F3B] border-t border-[#1B1F3B]/10 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="w-full max-w-[90rem] mx-auto px-6 flex flex-col items-center">
        
        {/* Section Header */}
        <div className="w-full max-w-5xl mx-auto text-center flex flex-col items-center mb-24">
          <ScrollReveal delay={0}>
            <span className="text-xs font-mono font-extrabold tracking-widest text-[#10143A] uppercase px-4 py-1.5 rounded-full border-2 border-[#10143A]/20 bg-white/60 mb-6 block">
              MEET THE PEOPLE
            </span>
          </ScrollReveal>

          <AnimatedText
            as="h2"
            text="THE PEOPLE BEHIND THE ORBIT."
            className="text-4xl sm:text-6xl md:text-8xl xl:text-9xl font-extrabold font-space tracking-tight text-[#10143A] uppercase leading-[0.92] text-center"
            delayStep={50}
          />

          <ScrollReveal delay={200}>
            <p className="text-lg sm:text-2xl font-space font-bold uppercase tracking-wide text-[#10143A]/80 mt-8 text-center leading-relaxed max-w-3xl">
              Different skills. Different perspectives. One community.
            </p>
          </ScrollReveal>
        </div>

        {/* 3 Founders Cards with Cool Hover Sheen & 3D Lift Animations */}
        <ScrollReveal delay={250} className="w-full max-w-7xl mx-auto mb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 items-stretch">
            {founders.map((founder) => {
              const IconComp = founder.icon;
              return (
                <div
                  key={founder.id}
                  className="group relative flex flex-col rounded-3xl overflow-hidden bg-white border-2 border-[#10143A]/10 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-700 cursor-pointer"
                >
                  {/* Photo Container with Shimmer & Zoom Effect */}
                  <div className="w-full h-80 sm:h-96 overflow-hidden bg-[#10143A] relative">
                    <img
                      src={founder.image}
                      alt={founder.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-90 group-hover:opacity-100"
                    />

                    {/* Light Sheen Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#10143A]/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-700" />
                    
                    {/* Animated Role Badge Pill */}
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                      <span className={`text-[11px] font-mono font-extrabold px-3 py-1 rounded-full shadow-md transition-all duration-500 group-hover:scale-105 ${founder.accentBadgeBg}`}>
                        {founder.accentBadgeText}
                      </span>
                    </div>

                    {/* Icon Badge Top Right */}
                    <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-[#10143A] group-hover:scale-110 transition-all duration-500">
                      <IconComp className="w-4 h-4 text-[#C5E838]" />
                    </div>
                  </div>

                  {/* Info Area below photo */}
                  <div className="p-7 sm:p-8 flex flex-col justify-between flex-1 bg-white border-t-2 border-[#10143A]/10 group-hover:bg-[#10143A] group-hover:text-white transition-colors duration-500">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-2xl sm:text-3xl font-extrabold font-space uppercase tracking-tight group-hover:text-white text-[#10143A] transition-colors duration-500">
                          {founder.name}
                        </h3>
                        <Sparkles className="w-5 h-5 text-[#C5E838] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>

                      <p className="text-xs font-mono font-extrabold tracking-widest text-[#10143A]/60 group-hover:text-[#C5E838] uppercase mb-4 transition-colors duration-500">
                        {founder.role}
                      </p>

                      <p className="text-xs sm:text-sm font-jakarta text-[#10143A]/80 group-hover:text-slate-200 leading-relaxed font-medium transition-colors duration-500">
                        {founder.bio}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-[#10143A]/10 group-hover:border-white/15 flex items-center justify-between text-[11px] font-mono font-extrabold uppercase text-[#10143A]/50 group-hover:text-slate-400 transition-colors duration-500">
                      <span>PLUTO FOUNDER</span>
                      <span>ORBIT GUILD</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* MEET THE TEAM Section Lowered with Generous Clearance */}
        <div className="w-full max-w-7xl mx-auto border-t-2 border-[#10143A]/15 mt-24 sm:mt-36 pt-24">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-mono font-extrabold tracking-widest text-[#10143A]/60 uppercase block mb-1">
                GUILD TEAM MEMBERS
              </span>
              <h3 className="text-3xl sm:text-5xl font-extrabold font-space uppercase tracking-tight text-[#10143A]">
                MEET THE TEAM
              </h3>
            </div>

            {/* Dedicated Prev & Next Side Buttons */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={handleScrollLeft}
                className="w-12 h-12 rounded-full border-2 border-[#10143A] bg-white text-[#10143A] flex items-center justify-center hover:bg-[#10143A] hover:text-white transition-all duration-300 shadow-md shrink-0 active:scale-95 cursor-pointer"
                aria-label="Previous Team Members"
              >
                <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
              </button>
              <button
                onClick={handleScrollRight}
                className="w-12 h-12 rounded-full border-2 border-[#10143A] bg-[#10143A] text-white flex items-center justify-center hover:bg-[#0A0D28] transition-all duration-300 shadow-md shrink-0 active:scale-95 cursor-pointer"
                aria-label="Next Team Members"
              >
                <ArrowRight className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Continuous Auto-Moving Cards Carousel with Pause on Hover */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            ref={scrollContainerRef}
            className="w-full flex gap-5 sm:gap-6 overflow-x-auto pb-8 pt-2 scrollbar-none no-scrollbar select-none"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="shrink-0 w-[210px] sm:w-[230px] rounded-2xl bg-white border-2 border-[#10143A]/10 overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between group cursor-pointer"
              >
                {/* Profile Photo Area */}
                <div className="w-full h-36 sm:h-40 overflow-hidden bg-[#10143A] relative shrink-0">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[9px] font-mono font-extrabold text-white uppercase tracking-widest">
                    {member.specialty.split('&')[0]}
                  </div>
                </div>

                {/* Information Area */}
                <div className="p-4 flex flex-col justify-between flex-1 border-t border-[#10143A]/10">
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold font-space uppercase text-[#10143A] tracking-tight leading-snug">
                      {member.name}
                    </h4>

                    <p className="text-[10px] font-mono font-bold text-[#10143A]/60 uppercase tracking-wider mt-0.5 mb-2">
                      {member.role}
                    </p>

                    <p className="text-xs font-jakarta text-[#10143A]/80 leading-snug font-medium line-clamp-2">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-[#10143A]/10 flex items-center justify-between text-[9px] font-mono font-bold uppercase text-[#10143A]/50">
                    <span>MEMBER</span>
                    <span>PLUTO</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Orbit Signature */}
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center mt-24 relative z-20 border-t-2 border-[#10143A]/15 pt-20">
          <ScrollReveal delay={0}>
            <p className="text-sm font-mono font-extrabold tracking-[0.3em] text-[#10143A]/60 uppercase">
              PLUTO CREATIVE ORBIT — ALL MINDS UNITED
            </p>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
};
