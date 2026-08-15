import React from 'react';

export const DeepSpaceSection: React.FC = () => {
  return (
    <section className="relative py-40 bg-[#10143A] text-white overflow-hidden flex flex-col items-center justify-center border-t border-white/10">
      <div className="max-w-5xl mx-auto px-6 text-center z-10">
        <h2 className="text-4xl sm:text-6xl md:text-8xl font-extrabold font-space tracking-tight uppercase leading-none mb-6">
          WE'RE JUST GETTING STARTED
        </h2>

        <h3 className="text-xl sm:text-3xl font-space font-medium text-slate-300 uppercase tracking-wide">
          THE BEST IDEAS HAVEN'T BEEN BUILT YET
        </h3>
      </div>
    </section>
  );
};
