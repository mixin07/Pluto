import React, { useState } from 'react';
import { WORK_PROJECTS } from '../data/workData';
import { WorkProject } from '../types';
import { ArrowUpRight, X } from 'lucide-react';

export const WorkSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);

  return (
    <section id="work" className="relative pt-32 pb-28 bg-[#E4E3DF] text-[#1B1F3B] border-t border-[#1B1F3B]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Centered Large Headline (Reference Screenshot 4 & Prompt match) */}
        <div className="text-center mb-16">
          <h2 className="text-6xl sm:text-8xl md:text-9xl font-extrabold font-space tracking-tight text-[#1B1F3B] uppercase leading-none">
            OUR WORK
          </h2>
          <p className="text-sm md:text-base font-space font-bold tracking-widest text-[#1B1F3B]/70 uppercase mt-4">
            IDEAS WE TURNED INTO DIGITAL EXPERIENCES
          </p>
        </div>

        {/* Fanned/Overlapping Project Composition (Reference Screenshot 4 match) */}
        <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Card 1: Warm Orange Brand Showcase (Angled Left - Screenshot 4 match) */}
          <div
            onClick={() => setSelectedProject(WORK_PROJECTS[0])}
            className="md:col-span-6 group cursor-pointer relative rounded-3xl bg-[#f59e0b] p-6 md:p-8 text-[#1B1F3B] shadow-2xl hover:scale-[1.02] transition-all duration-500 border border-black/10"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-black/10 text-xs font-mono font-bold uppercase tracking-widest">
                {WORK_PROJECTS[0].category}
              </span>
              <button className="btn-pill-navy py-1.5 px-3 text-[10px]">
                <span>VIEW PROJECT</span>
                <div className="icon-badge w-5 h-5">
                  <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                </div>
              </button>
            </div>

            <h3 className="text-3xl sm:text-4xl font-extrabold font-space uppercase mb-2">
              {WORK_PROJECTS[0].title}
            </h3>
            <p className="text-xs font-jakarta text-[#1B1F3B]/80 mb-6">
              {WORK_PROJECTS[0].description}
            </p>

            <div className="relative rounded-2xl overflow-hidden border-2 border-black/20 shadow-2xl bg-white aspect-[16/10]">
              <img
                src={WORK_PROJECTS[0].image}
                alt={WORK_PROJECTS[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Card 2: Stacked Dark Browser Window Showcase (Right - Screenshot 4 match) */}
          <div
            onClick={() => setSelectedProject(WORK_PROJECTS[1])}
            className="md:col-span-6 group cursor-pointer relative rounded-3xl bg-[#10143A] p-6 md:p-8 text-white shadow-2xl hover:scale-[1.02] transition-all duration-500 border border-white/10 md:-translate-y-6"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-mono font-bold uppercase tracking-widest text-[#A9D9D4]">
                {WORK_PROJECTS[1].category}
              </span>
              <button className="btn-pill-white py-1.5 px-3 text-[10px]">
                <span>VIEW PROJECT</span>
                <div className="icon-badge w-5 h-5">
                  <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                </div>
              </button>
            </div>

            <h3 className="text-3xl sm:text-4xl font-extrabold font-space uppercase mb-2">
              {WORK_PROJECTS[1].title}
            </h3>
            <p className="text-xs font-jakarta text-slate-300 mb-6">
              {WORK_PROJECTS[1].description}
            </p>

            <div className="relative rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-black aspect-[16/10]">
              <img
                src={WORK_PROJECTS[1].image}
                alt={WORK_PROJECTS[1].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-[#10143A]/90 backdrop-blur-xl flex items-center justify-center p-6 animate-fadeIn">
          <div className="relative w-full max-w-3xl bg-[#E4E3DF] text-[#1B1F3B] border border-[#1B1F3B]/20 rounded-3xl overflow-hidden shadow-2xl p-8 md:p-12">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#1B1F3B]/10 text-[#1B1F3B] hover:bg-[#1B1F3B] hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <span className="px-3.5 py-1 rounded-full bg-[#1B1F3B] text-[#A9D9D4] text-xs font-mono uppercase tracking-widest">
              {selectedProject.category}
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold font-space uppercase tracking-tight my-4">
              {selectedProject.title}
            </h2>

            <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden my-6 border border-[#1B1F3B]/20">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-sm font-jakarta text-[#1B1F3B]/80 leading-relaxed mb-6">
              {selectedProject.longDescription}
            </p>

            <div className="flex items-center justify-between pt-6 border-t border-[#1B1F3B]/20">
              <span className="text-sm font-mono font-bold text-[#1B1F3B]">METRIC: {selectedProject.metrics}</span>
              <button
                onClick={() => setSelectedProject(null)}
                className="btn-pill-navy"
              >
                <span>CLOSE</span>
                <div className="icon-badge">
                  <X className="w-3.5 h-3.5" />
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
