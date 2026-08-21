import React from 'react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';
import { SectionAtmosphere } from './space/SectionAtmosphere';
import { ConcentricRings } from './ui/ConcentricRings';

export const IntroSection: React.FC = () => {
  return (
    <section
      id="about"
      className="section-editorial overflow-hidden relative"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <SectionAtmosphere glowColor="var(--accent)" glowPosition="right" />

      <div className="section-container relative" style={{ zIndex: 2 }}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
          <div className="flex-1 min-w-0">
            <ScrollReveal delay={0}>
              <div className="section-label mb-8">
                <span className="label-num">01</span>
                <span className="label-divider" />
                <span>ABOUT</span>
              </div>
            </ScrollReveal>

            <AnimatedText
              as="h2"
              text="We create digital experiences that people remember."
              className="font-space font-bold leading-[1.12]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em', color: 'var(--text)' }}
              delayStep={45}
            />

            <ScrollReveal delay={300}>
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                <p className="text-[1rem] sm:text-[1.0625rem] font-jakarta leading-[1.65]"
                   style={{ color: 'var(--text-secondary)' }}>
                  We combine development, design, creativity and collaboration to create digital experiences that people remember. From first concept to final pixel, every detail matters.
                </p>
                <p className="text-[1rem] sm:text-[1.0625rem] font-jakarta leading-[1.65]"
                   style={{ color: 'var(--text-secondary)' }}>
                  We're not a template studio. We're a collective of builders, designers and thinkers who care about the craft. Every project is a new opportunity to do something different.
                </p>
              </div>
            </ScrollReveal>
          </div>

          <div className="hidden lg:block flex-shrink-0" style={{ width: 'min(40%, 420px)', aspectRatio: '1' }}>
            <ConcentricRings />
          </div>
        </div>
      </div>
    </section>
  );
};
