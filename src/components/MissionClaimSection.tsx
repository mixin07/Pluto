import React, { useRef } from 'react';

import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';
import { SectionAtmosphere } from './space/SectionAtmosphere';
import { MissionCrosshair } from './ui/Crosshair';

export const MissionClaimSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const principles = [
    {
      num: '01',
      title: 'CREATE',
      tag: 'EXPERIENCES',
      desc: 'Turn ideas into experiences people can see, use and remember.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    },
    {
      num: '02',
      title: 'COLLABORATE',
      tag: 'ONE ORBIT',
      desc: 'Bring different minds, skills and perspectives into one orbit.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop',
    },
    {
      num: '03',
      title: 'EXPLORE',
      tag: 'INNOVATION',
      desc: 'Experiment with technology, design and new ways of thinking.',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="mission"
      className="section-editorial overflow-hidden relative"
      style={{ backgroundColor: 'var(--bg)', paddingTop: 'clamp(2.5rem, 6vw, 6rem)', paddingBottom: 'clamp(3.5rem, 8vw, 8rem)' }}
    >
      <SectionAtmosphere glowColor="var(--accent)" glowPosition="center" />
      <MissionCrosshair sectionRef={sectionRef} />

      <div className="section-container relative z-10">
        {/* Mission Statement — left-aligned editorial */}
        <div className="max-w-4xl mb-16 lg:mb-24">
          <ScrollReveal delay={0}>
            <div className="section-label mb-6">
              <span className="label-num">03</span>
              <span className="label-divider" />
              <span>MISSION</span>
            </div>
          </ScrollReveal>

          <AnimatedText
            as="h2"
            text="We turn ideas into something real."
            className="font-space font-bold leading-[1.12]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em', color: 'var(--text)' }}
            delayStep={45}
          />

          <ScrollReveal delay={200}>
            <div className="mt-8 space-y-5 max-w-2xl">
              <p className="text-[1.0625rem] sm:text-[1.125rem] font-jakarta font-semibold leading-[1.6]"
                 style={{ color: 'var(--text-secondary)' }}>
                We believe every great idea starts with a spark. Our mission is to bring technology, creativity and people together to transform that spark into digital experiences that are meaningful, useful and built to last.
              </p>
              <p className="text-[0.9375rem] font-jakarta leading-[1.65]"
                 style={{ color: 'var(--text-muted)' }}>
                We don't just want to build what's expected. We want to explore what's possible. That means questioning conventions, pushing boundaries, and never settling for ordinary.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Principles — Fluid Glass Cards */}
        <div>
          <ScrollReveal delay={100}>
            <div className="section-label mb-8">
              <span>OUR PRINCIPLES</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 auto-rows-[minmax(220px,auto)]">

              {/* CREATE — large */}
              <div className="mission-principle-card group lg:col-span-7 lg:row-span-2 relative">
                <div className="absolute inset-0">
                  <img src={principles[0].image} alt={principles[0].title}
                       className="mission-principle-card-img" loading="lazy" />
                  <div className="mission-principle-card-overlay" />
                </div>

                <div className="relative z-10 h-full flex flex-col justify-between p-7 sm:p-9 min-h-[280px] lg:min-h-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.6875rem] font-space font-medium tracking-wider uppercase"
                          style={{ color: 'rgba(247,245,240,0.4)' }}>{principles[0].num}</span>
                    <span className="text-[0.5625rem] font-mono tracking-widest uppercase"
                          style={{ color: 'var(--accent)' }}>{principles[0].tag}</span>
                  </div>

                  <div className="pt-8 border-t mt-auto" style={{ borderColor: 'rgba(247,245,240,0.1)' }}>
                    <h3 className="text-[1.75rem] sm:text-[2rem] font-space font-bold uppercase tracking-tight leading-[1.08] mb-3"
                        style={{ color: 'var(--text)' }}>{principles[0].title}</h3>
                    <p className="text-[0.9375rem] font-jakarta leading-[1.55] max-w-sm"
                       style={{ color: 'var(--text-secondary)' }}>{principles[0].desc}</p>
                  </div>
                </div>
              </div>

              {/* COLLABORATE */}
              <div className="mission-principle-card group lg:col-span-5 relative">
                <div className="absolute inset-0">
                  <img src={principles[1].image} alt={principles[1].title}
                       className="mission-principle-card-img" loading="lazy" />
                  <div className="mission-principle-card-overlay" />
                </div>

                <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-7 min-h-[200px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.625rem] font-space font-medium tracking-wider uppercase"
                          style={{ color: 'rgba(247,245,240,0.4)' }}>{principles[1].num}</span>
                    <span className="text-[0.5625rem] font-mono tracking-widest uppercase"
                          style={{ color: 'var(--purple)' }}>{principles[1].tag}</span>
                  </div>

                  <div className="pt-5 border-t" style={{ borderColor: 'rgba(247,245,240,0.1)' }}>
                    <h3 className="text-[1.25rem] font-space font-bold uppercase tracking-tight leading-[1.1] mb-2"
                        style={{ color: 'var(--text)' }}>{principles[1].title}</h3>
                    <p className="text-[0.8125rem] font-jakarta leading-[1.5]"
                       style={{ color: 'var(--text-secondary)' }}>{principles[1].desc}</p>
                  </div>
                </div>
              </div>

              {/* EXPLORE */}
              <div className="mission-principle-card group lg:col-span-5 relative">
                <div className="absolute inset-0">
                  <img src={principles[2].image} alt={principles[2].title}
                       className="mission-principle-card-img" loading="lazy" />
                  <div className="mission-principle-card-overlay" />
                </div>

                <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-7 min-h-[200px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.625rem] font-space font-medium tracking-wider uppercase"
                          style={{ color: 'rgba(247,245,240,0.4)' }}>{principles[2].num}</span>
                    <span className="text-[0.5625rem] font-mono tracking-widest uppercase"
                          style={{ color: 'var(--accent)' }}>{principles[2].tag}</span>
                  </div>

                  <div className="pt-5 border-t" style={{ borderColor: 'rgba(247,245,240,0.1)' }}>
                    <h3 className="text-[1.25rem] font-space font-bold uppercase tracking-tight leading-[1.1] mb-2"
                        style={{ color: 'var(--text)' }}>{principles[2].title}</h3>
                    <p className="text-[0.8125rem] font-jakarta leading-[1.5]"
                       style={{ color: 'var(--text-secondary)' }}>{principles[2].desc}</p>
                  </div>
                </div>
              </div>

            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
