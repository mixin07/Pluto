import React, { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';

interface Project {
  num: string;
  name: string;
  oneLiner: string;
  objective: string;
  builtWith: string[];
  image: string;
  accentCardBg: string;
  textColor: string;
  descColor: string;
  buttonBg: string;
  buttonText: string;
  badgeBg: string;
}

export const WorkSection: React.FC = () => {
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      num: '01',
      name: 'CHRONOS ORBIT',
      oneLiner: 'Real-time 3D luxury timepiece engine and web experience.',
      objective: 'Building an interactive 3D configurator with 60FPS realtime GLSL shader materials and precision camera orbital physics.',
      builtWith: ['React', 'WebGL', 'Three.js', 'Tailwind'],
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
      accentCardBg: 'bg-white text-[#10143A] border-2 border-[#10143A]/10',
      textColor: 'text-[#10143A]',
      descColor: 'text-[#10143A]/80',
      buttonBg: 'bg-[#10143A] text-white',
      buttonText: 'text-white',
      badgeBg: 'bg-[#E4E3DF] text-[#10143A]',
    },
    {
      num: '02',
      name: 'NEBULA PROTOCOL',
      oneLiner: 'Next-gen decentralized liquidity protocol & dynamic telemetry app.',
      objective: 'Engineered dark glassmorphic spacecraft telemetry interface with live liquidity streaming and instant wallet synchronization.',
      builtWith: ['Next.js', 'TypeScript', 'Tailwind', 'Ethers.js'],
      image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1200&auto=format&fit=crop',
      accentCardBg: 'bg-[#10143A] text-white border-2 border-white/10',
      textColor: 'text-white',
      descColor: 'text-slate-200',
      buttonBg: 'bg-white text-[#10143A]',
      buttonText: 'text-[#10143A]',
      badgeBg: 'bg-white/10 text-white',
    },
    {
      num: '03',
      name: 'ASTRO KINETICS',
      oneLiner: 'Global digital campaign & 3D interactive narrative for aerospace innovation.',
      objective: 'Created viral interactive brand campaign with dynamic spatial scrolling, kinetic typography, and custom soundscape integration.',
      builtWith: ['React', 'GSAP', 'WebGL', 'Tailwind'],
      image: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=1200&auto=format&fit=crop',
      accentCardBg: 'bg-[#E4E3DF] text-[#10143A] border-2 border-[#10143A]/15',
      textColor: 'text-[#10143A]',
      descColor: 'text-[#10143A]/85',
      buttonBg: 'bg-[#10143A] text-white',
      buttonText: 'text-white',
      badgeBg: 'bg-[#10143A]/10 text-[#10143A]',
    },
  ];

  return (
    <section
      id="work"
      className="w-full relative py-32 sm:py-48 bg-[#E4E3DF] text-[#1B1F3B] border-t border-[#1B1F3B]/10 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="w-full max-w-[90rem] mx-auto px-6 flex flex-col items-center">
        
        {/* Section Header */}
        <div className="w-full max-w-5xl mx-auto text-center flex flex-col items-center mb-20">
          <ScrollReveal delay={0}>
            <span className="text-xs font-mono font-extrabold tracking-widest text-[#10143A] uppercase px-4 py-1.5 rounded-full border-2 border-[#10143A]/20 bg-white/60 mb-6 block">
              OUR WORK
            </span>
          </ScrollReveal>

          <AnimatedText
            as="h2"
            text="WE BUILD. YOU EXPERIENCE."
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold font-space tracking-tight text-[#10143A] uppercase leading-[0.92] text-center"
            delayStep={50}
          />

          <ScrollReveal delay={200}>
            <p className="text-base sm:text-xl font-jakarta font-medium text-[#10143A]/80 mt-8 text-center leading-relaxed max-w-2xl">
              From first concept to final interaction, every project is built with purpose, creativity and attention to detail.
            </p>
          </ScrollReveal>
        </div>

        {/* Side-by-Side Compact Project Cards Grid */}
        <ScrollReveal delay={200} className="w-full max-w-7xl mx-auto mb-36">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {projects.map((project) => (
              <div
                key={project.num}
                className={`flex flex-col rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group ${project.accentCardBg}`}
              >
                {/* Media Image Preview */}
                <div
                  onClick={() => setActiveModalProject(project)}
                  className="w-full h-48 sm:h-56 shrink-0 overflow-hidden bg-[#10143A] relative cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <span className="absolute top-4 left-4 text-xs font-mono font-extrabold px-3 py-1 rounded-full bg-black/60 text-white backdrop-blur-md">
                    {project.num}
                  </span>
                </div>

                {/* Info Container */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-6">
                  <div>
                    <h3 className={`text-xl sm:text-2xl font-extrabold font-space uppercase tracking-tight mb-2 ${project.textColor}`}>
                      {project.name}
                    </h3>

                    <p className={`text-xs sm:text-sm font-jakarta font-bold leading-relaxed mb-5 ${project.textColor}`}>
                      {project.oneLiner}
                    </p>

                    <div className="space-y-1.5 mb-5 border-l-2 border-current/20 pl-3">
                      <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest opacity-60 block">
                        OBJECTIVE
                      </span>
                      <p className={`text-xs font-jakarta leading-relaxed ${project.descColor}`}>
                        {project.objective}
                      </p>
                    </div>

                    <div className="space-y-1.5 mb-6">
                      <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest opacity-60 block">
                        BUILT WITH
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.builtWith.map((tech) => (
                          <span
                            key={tech}
                            className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase ${project.badgeBg}`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className={`w-full inline-flex items-center justify-between px-5 py-3 rounded-full font-space font-extrabold text-xs uppercase tracking-wider transition-all duration-300 shadow-md ${project.buttonBg}`}
                    >
                      <span>VIEW PROJECT</span>
                      <div className="w-5 h-5 rounded-full bg-current text-white flex items-center justify-center shrink-0">
                        <ArrowUpRight className="w-3 h-3 stroke-[2.5] text-black" />
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Bottom Section: MORE IS ON THE WAY. */}
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center mt-16 relative z-20 border-t-2 border-[#10143A]/15 pt-24">
          <ScrollReveal delay={0}>
            <AnimatedText
              as="h3"
              text="MORE IS ON THE WAY."
              className="text-4xl sm:text-6xl md:text-8xl font-extrabold font-space tracking-tight text-[#10143A] uppercase leading-[0.92] text-center"
              delayStep={60}
            />
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-lg sm:text-2xl font-jakarta font-medium text-[#10143A]/80 mt-6 text-center leading-relaxed max-w-2xl">
              We're constantly building, experimenting and turning new ideas into reality.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={350}>
            <div className="mt-12">
              <a
                href="mailto:hello@pluto.community"
                className="inline-flex items-center gap-4 px-8 py-4 sm:px-10 sm:py-5 rounded-full bg-[#10143A] text-white font-space font-extrabold text-sm sm:text-base uppercase tracking-wider hover:bg-[#0A0D28] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group shadow-xl"
              >
                <span>START A PROJECT</span>
                <div className="w-8 h-8 rounded-full bg-white text-[#10143A] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-md">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </a>
            </div>
          </ScrollReveal>
        </div>

      </div>

      {/* Case Study Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl rounded-3xl bg-[#10143A] text-white p-8 sm:p-10 border border-white/20 shadow-2xl">
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-mono font-bold tracking-widest text-[#A9D9D4] uppercase block mb-2">
              CASE STUDY // {activeModalProject.num}
            </span>

            <h3 className="text-3xl sm:text-4xl font-extrabold font-space uppercase mb-4">
              {activeModalProject.name}
            </h3>

            <div className="rounded-xl overflow-hidden mb-6 aspect-[16/9] border border-white/10">
              <img
                src={activeModalProject.image}
                alt={activeModalProject.name}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-sm sm:text-base font-jakarta text-slate-200 leading-relaxed mb-6">
              {activeModalProject.objective}
            </p>

            <div className="flex items-center justify-between pt-6 border-t border-white/15">
              <div className="flex flex-wrap gap-2">
                {activeModalProject.builtWith.map((tech) => (
                  <span key={tech} className="px-2.5 py-1 rounded bg-white/10 text-[10px] font-mono uppercase text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href="mailto:hello@pluto.community"
                onClick={() => setActiveModalProject(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#10143A] text-xs font-space font-bold uppercase tracking-wider hover:bg-slate-100 transition-all"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
