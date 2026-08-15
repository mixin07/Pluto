import React from 'react';
import { SERVICES_DATA } from '../data/servicesData';
import { ArrowUpRight } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="relative pt-32 pb-24 bg-[#E4E3DF] text-[#1B1F3B] border-t border-[#1B1F3B]/10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-xs font-mono font-bold text-[#1B1F3B]/60 uppercase tracking-widest block mb-3">
              // DISCIPLINE MATRIX
            </span>
            <h2 className="text-5xl sm:text-7xl md:text-8xl font-extrabold font-space tracking-tight text-[#1B1F3B] uppercase leading-none">
              WHAT WE BUILD
            </h2>
          </div>
          <p className="text-base font-jakarta font-medium text-[#1B1F3B]/75 max-w-md leading-relaxed">
            Five capabilities engineered by a cross-discipline guild to deliver digital products beyond ordinary expectations.
          </p>
        </div>

        {/* Editorial Row-Based List (01-05) Matching Master Prompt */}
        <div className="border-t border-b border-[#1B1F3B]/20 divide-y divide-[#1B1F3B]/20">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="group py-8 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:px-4 transition-all duration-300"
            >
              <div className="flex items-baseline gap-6 md:gap-12">
                <span className="text-2xl md:text-3xl font-mono font-bold text-[#1B1F3B]/40 group-hover:text-[#1B1F3B]">
                  {service.number}
                </span>
                <div>
                  <h3 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-space uppercase tracking-tight text-[#1B1F3B]">
                    {service.title}
                  </h3>
                  <p className="text-sm font-jakarta text-[#1B1F3B]/70 mt-2 max-w-xl">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="text-xs font-mono font-bold text-[#1B1F3B]/60 uppercase tracking-widest hidden lg:block">
                  {service.subtitle}
                </span>
                <a href="#contact" className="w-10 h-10 rounded-full border border-[#1B1F3B]/30 flex items-center justify-center text-[#1B1F3B] group-hover:bg-[#1B1F3B] group-hover:text-white group-hover:border-[#1B1F3B] transition-all">
                  <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
