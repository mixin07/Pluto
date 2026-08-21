import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';

interface Project {
  num: string;
  name: string;
  oneLiner: string;
  objective: string;
  builtWith: string[];
  image: string;
  client: string;
}

const PROJECTS: Project[] = [
  {
    num: '01',
    name: 'CHRONOS ORBIT',
    oneLiner: 'Real-time 3D luxury timepiece engine and web experience.',
    objective: 'Building an interactive 3D configurator with 60FPS realtime GLSL shader materials and precision camera orbital physics.',
    builtWith: ['React', 'WebGL', 'Three.js', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    client: 'Chronos Genève',
  },
  {
    num: '02',
    name: 'NEBULA PROTOCOL',
    oneLiner: 'Next-gen decentralized liquidity protocol & dynamic telemetry app.',
    objective: 'Engineered dark glassmorphic spacecraft telemetry interface with live liquidity streaming and instant wallet synchronization.',
    builtWith: ['Next.js', 'TypeScript', 'Tailwind', 'Ethers.js'],
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1200&auto=format&fit=crop',
    client: 'Nebula Labs',
  },
  {
    num: '03',
    name: 'ASTRO KINETICS',
    oneLiner: 'Global digital campaign & 3D interactive narrative for aerospace innovation.',
    objective: 'Created viral interactive brand campaign with dynamic spatial scrolling, kinetic typography, and custom soundscape integration.',
    builtWith: ['React', 'GSAP', 'WebGL', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=1200&auto=format&fit=crop',
    client: 'Astro Kinetics',
  },
  {
    num: '04',
    name: 'SOLARIS DYNAMICS',
    oneLiner: 'AI-powered energy management dashboard with predictive analytics.',
    objective: 'Designed and built a real-time monitoring platform with machine learning models for grid optimization and consumption forecasting.',
    builtWith: ['Next.js', 'Python', 'TensorFlow', 'D3.js'],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop',
    client: 'Solaris Energy',
  },
  {
    num: '05',
    name: 'VOID COLLECTIVE',
    oneLiner: 'Immersive digital art platform with real-time collaborative canvas.',
    objective: 'Engineered a multiplayer creative environment supporting live brush synchronization, WebGL rendering, and infinite canvas navigation.',
    builtWith: ['React', 'WebRTC', 'Canvas API', 'Rust'],
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop',
    client: 'Void Studios',
  },
];

const CTA_PARTICLES = [
  { left: '15%', top: '20%', size: 2, delay: 0, dur: 6 },
  { left: '75%', top: '30%', size: 3, delay: 1.5, dur: 5 },
  { left: '40%', top: '60%', size: 2, delay: 3, dur: 7 },
  { left: '85%', top: '70%', size: 2, delay: 0.8, dur: 5.5 },
  { left: '25%', top: '80%', size: 3, delay: 2, dur: 6.5 },
  { left: '60%', top: '15%', size: 2, delay: 4, dur: 5 },
];

export const WorkSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="work"
      className="section-editorial overflow-hidden relative"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-8">
            <ScrollReveal delay={0}>
              <div className="section-label mb-6">
                <span className="label-num">04</span>
                <span className="label-divider" />
                <span>WORK</span>
              </div>
            </ScrollReveal>
            <AnimatedText
              as="h2"
              text="We build. You experience."
              className="font-space font-bold leading-[1.12]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em', color: 'var(--text)' }}
              delayStep={45}
            />
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <ScrollReveal delay={200}>
              <p className="text-[0.9375rem] font-jakarta leading-[1.6]"
                 style={{ color: 'var(--text-secondary)' }}>
                From first concept to final interaction, every project is built with purpose, creativity and attention to detail.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Accordion Gallery */}
        <ScrollReveal delay={150}>
          <div className="accordion-gallery">
            {PROJECTS.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={project.num}
                  className={`accordion-panel ${isActive ? 'accordion-panel--active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(index);
                    }
                  }}
                  aria-label={`View project: ${project.name}`}
                >
                  {/* Background Image */}
                  <div className="accordion-panel__image-wrap">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="accordion-panel__image"
                      loading="lazy"
                    />
                    <div className="accordion-panel__overlay" />
                  </div>

                  {/* Project Info — visible on active panel */}
                  <div className={`accordion-panel__content ${isActive ? 'accordion-panel__content--visible' : ''}`}>
                    <span className="accordion-panel__num">{project.num}</span>
                    <h3 className="accordion-panel__title">{project.name}</h3>
                    <p className="accordion-panel__desc">{project.oneLiner}</p>
                  </div>

                  {/* Vertical label — visible on collapsed panels */}
                  <div className={`accordion-panel__label ${isActive ? 'accordion-panel__label--hidden' : ''}`}>
                    <span className="accordion-panel__label-name">{project.name}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Bottom CTA */}
        <ScrollReveal delay={300}>
          <div className="work-cta-transition relative mt-10 lg:mt-12 mb-2 lg:mb-4">
            {/* Subtle radial glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
              <div className="work-cta-glow" />
            </div>
            {/* Floating particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
              {CTA_PARTICLES.map((p, i) => (
                <span
                  key={i}
                  className="work-cta-particle"
                  style={{
                    left: p.left,
                    top: p.top,
                    width: p.size,
                    height: p.size,
                    animationDelay: `${p.delay}s`,
                    animationDuration: `${p.dur}s`,
                  }}
                />
              ))}
            </div>
            {/* CTA content */}
            <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-[1.375rem] font-space font-bold uppercase tracking-tight mb-2"
                    style={{ color: 'var(--text)' }}>
                  More is on the way.
                </h3>
                <p className="text-[0.9375rem] font-jakarta"
                   style={{ color: 'var(--text-secondary)' }}>
                  We're constantly building, experimenting and turning new ideas into reality.
                </p>
              </div>
              <a href="mailto:startwithpluto@gmail.com" className="btn-primary shrink-0">
                <span>START A PROJECT</span>
                <div className="btn-arrow">
                  <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                </div>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
