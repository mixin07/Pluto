import React, { useState, useEffect } from 'react';
import { Sparkles, Compass, Target, Cpu, CheckCircle2, Rocket, ArrowUpRight } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';

interface ProcessStep {
  num: string;
  phase: string;
  headline: string;
  desc: string;
  icon: React.ElementType;
  accentColor: string;
  pillBg: string;
}

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const steps: ProcessStep[] = [
    {
      num: '01',
      phase: 'DISCOVER',
      headline: 'WE LISTEN FIRST.',
      desc: 'We understand your idea, goals, audience and what you want to achieve.',
      icon: Compass,
      accentColor: 'border-[#C5E838] text-[#C5E838]',
      pillBg: 'bg-[#C5E838] text-[#10143A]',
    },
    {
      num: '02',
      phase: 'DEFINE',
      headline: 'WE FIND THE DIRECTION.',
      desc: 'We shape the concept, define the requirements and create a clear path forward.',
      icon: Target,
      accentColor: 'border-white text-white',
      pillBg: 'bg-white text-[#10143A]',
    },
    {
      num: '03',
      phase: 'CREATE',
      headline: 'WE BRING IT TO LIFE.',
      desc: 'Design, development, content and creativity come together to build the experience.',
      icon: Cpu,
      accentColor: 'border-[#A9D9D4] text-[#A9D9D4]',
      pillBg: 'bg-[#A9D9D4] text-[#10143A]',
    },
    {
      num: '04',
      phase: 'REFINE',
      headline: 'WE MAKE IT BETTER.',
      desc: 'We test, improve and fine-tune every detail until everything feels right.',
      icon: CheckCircle2,
      accentColor: 'border-[#C5E838] text-[#C5E838]',
      pillBg: 'bg-[#C5E838] text-[#10143A]',
    },
    {
      num: '05',
      phase: 'LAUNCH',
      headline: 'WE PUT IT OUT THERE.',
      desc: 'Your idea is ready to leave the orbit and reach the people it was made for.',
      icon: Rocket,
      accentColor: 'border-white text-white',
      pillBg: 'bg-white text-[#10143A]',
    },
  ];

  // Automatic live card jumping timer (01 -> 02 -> 03 -> 04 -> 05 -> 01)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 2800);

    return () => clearInterval(timer);
  }, [isPaused, steps.length]);

  return (
    <section
      id="process"
      className="w-full relative py-32 sm:py-48 bg-[#E4E3DF] text-[#1B1F3B] border-t border-[#1B1F3B]/10 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="w-full max-w-[90rem] mx-auto px-6 flex flex-col items-center">
        
        {/* Section Header */}
        <div className="w-full max-w-5xl mx-auto text-center flex flex-col items-center mb-24">
          <ScrollReveal delay={0}>
            <span className="text-xs font-mono font-extrabold tracking-widest text-[#10143A] uppercase px-4 py-1.5 rounded-full border-2 border-[#10143A]/20 bg-white/60 mb-6 block">
              HOW WE WORK
            </span>
          </ScrollReveal>

          <AnimatedText
            as="h2"
            text="FROM IDEA TO ORBIT."
            className="text-4xl sm:text-6xl md:text-8xl xl:text-9xl font-extrabold font-space tracking-tight text-[#10143A] uppercase leading-[0.92] text-center"
            delayStep={50}
          />

          <ScrollReveal delay={200}>
            <p className="text-base sm:text-xl font-jakarta font-medium text-[#10143A]/80 mt-8 text-center leading-relaxed max-w-2xl">
              Every great project starts with an idea. We help you take it from a thought to something people can actually experience.
            </p>
          </ScrollReveal>
        </div>

        {/* 5-Step Live Auto-Jumping Orbital Timeline */}
        <ScrollReveal delay={250} className="w-full max-w-7xl mx-auto mb-36">
          
          {/* Desktop/Tablet Horizontal Step Nav Selector with Generous Bottom Spacing */}
          <div className="hidden md:flex items-center justify-between relative mb-24 px-4 pt-4">
            {/* Connecting Timeline Line */}
            <div className="absolute top-1/2 left-8 right-8 h-1 bg-[#10143A]/15 -translate-y-1/2 z-0" />
            <div
              className="absolute top-1/2 left-8 h-1 bg-[#10143A] -translate-y-1/2 z-0 transition-all duration-700"
              style={{ width: `${(activeStep / (steps.length - 1)) * 88 + 2}%` }}
            />

            {steps.map((step, index) => {
              const IconComp = step.icon;
              const isActive = index === activeStep;
              return (
                <button
                  key={step.num}
                  onClick={() => {
                    setActiveStep(index);
                    setIsPaused(true);
                  }}
                  className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-none"
                >
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center font-space font-extrabold text-sm border-2 transition-all duration-500 shadow-md ${
                      isActive
                        ? 'bg-[#10143A] text-white border-[#10143A] scale-125 shadow-xl ring-4 ring-[#10143A]/20'
                        : 'bg-white text-[#10143A] border-[#10143A]/20 hover:border-[#10143A] hover:scale-110'
                    }`}
                  >
                    <IconComp className={`w-5 h-5 ${isActive ? 'text-[#C5E838]' : 'text-[#10143A]'}`} />
                  </div>
                  <span className={`text-[11px] font-mono font-extrabold uppercase mt-3 tracking-widest transition-colors ${isActive ? 'text-[#10143A]' : 'text-[#10143A]/50'}`}>
                    {step.num} — {step.phase}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 5 Cards Container with Auto-Jumping Live Movement and Pause on Hover */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="w-full grid grid-cols-1 md:grid-cols-5 gap-6 items-stretch"
          >
            {steps.map((step, index) => {
              const IconComp = step.icon;
              const isActive = index === activeStep;
              return (
                <div
                  key={step.num}
                  onClick={() => {
                    setActiveStep(index);
                    setIsPaused(true);
                  }}
                  className={`flex flex-col justify-between rounded-3xl p-6 sm:p-7 border-2 transition-all duration-500 cursor-pointer ${
                    isActive
                      ? 'bg-[#10143A] text-white border-[#10143A] shadow-2xl -translate-y-3 scale-[1.03] z-20'
                      : 'bg-white text-[#10143A] border-[#10143A]/10 shadow-sm opacity-80 hover:opacity-100 hover:border-[#10143A]/30 hover:-translate-y-1'
                  }`}
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-5">
                      <span className={`text-xs font-mono font-extrabold px-3 py-1 rounded-full ${
                        isActive ? 'bg-[#C5E838] text-[#10143A]' : 'bg-[#E4E3DF] text-[#10143A]'
                      }`}>
                        {step.num}
                      </span>
                      <IconComp className={`w-5 h-5 ${isActive ? 'text-[#C5E838]' : 'text-[#10143A]/40'}`} />
                    </div>

                    {/* Phase Tag */}
                    <span className={`text-[10px] font-mono font-extrabold tracking-widest uppercase block mb-2 ${
                      isActive ? 'text-[#A9D9D4]' : 'text-[#10143A]/50'
                    }`}>
                      {step.phase}
                    </span>

                    {/* Headline */}
                    <h3 className={`text-lg sm:text-xl font-extrabold font-space uppercase tracking-tight leading-snug mb-3 ${
                      isActive ? 'text-white' : 'text-[#10143A]'
                    }`}>
                      {step.headline}
                    </h3>

                    {/* Description */}
                    <p className={`text-xs sm:text-sm font-jakarta leading-relaxed font-medium ${
                      isActive ? 'text-slate-200' : 'text-[#10143A]/80'
                    }`}>
                      {step.desc}
                    </p>
                  </div>

                  {/* Indicator Footer */}
                  <div className="mt-8 pt-4 border-t border-current/15 flex items-center justify-between">
                    <span className="text-[9px] font-mono font-extrabold uppercase opacity-60">
                      STEP {step.num} OF 05
                    </span>
                    <Sparkles className={`w-3.5 h-3.5 ${isActive ? 'text-[#C5E838] animate-pulse' : 'opacity-0'}`} />
                  </div>
                </div>
              );
            })}
          </div>

        </ScrollReveal>

        {/* End of Section Statement (FROM A SIMPLE IDEA TO SOMETHING REAL. THAT'S THE PLUTO WAY.) */}
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center mt-20 relative z-20 border-t-2 border-[#10143A]/15 pt-24">
          <ScrollReveal delay={0}>
            <AnimatedText
              as="h3"
              text="FROM A SIMPLE IDEA TO SOMETHING REAL."
              className="text-4xl sm:text-6xl md:text-8xl font-extrabold font-space tracking-tight text-[#10143A] uppercase leading-[0.92] text-center"
              delayStep={60}
            />
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-xl sm:text-3xl md:text-4xl font-space font-extrabold uppercase tracking-widest text-[#10143A] mt-8 text-center leading-snug">
              THAT'S THE PLUTO WAY.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={350}>
            <div className="mt-12">
              <a
                href="mailto:hello@pluto.community"
                className="inline-flex items-center gap-4 px-8 py-4 sm:px-10 sm:py-5 rounded-full bg-[#10143A] text-white font-space font-extrabold text-sm sm:text-base uppercase tracking-wider hover:bg-[#0A0D28] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group shadow-xl"
              >
                <span>LAUNCH WITH PLUTO</span>
                <div className="w-8 h-8 rounded-full bg-white text-[#10143A] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-md">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </a>
            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
};
