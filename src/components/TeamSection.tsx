import React from 'react';

export const TeamSection: React.FC = () => {
  const roles = [
    { title: 'DEVELOPERS', count: '14 ACTIVE PODS', desc: 'WebGL, React, Next.js & GPU Architecture' },
    { title: 'DESIGNERS', count: '08 CREATIVE LEADS', desc: 'UI/UX Systems, Kinetic Typography & Identity' },
    { title: 'CREATORS', count: '10 DIRECTORS', desc: '3D Motion Graphics, VFX & Editorial Storytelling' },
    { title: 'COMMUNICATORS', count: '06 STRATEGISTS', desc: 'PR Syndication, Press Outreach & Community Growth' },
  ];

  return (
    <section id="community" className="relative pt-32 pb-24 bg-[#E4E3DF] text-[#1B1F3B] border-t border-[#1B1F3B]/10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-4xl mb-16">
          <span className="text-xs font-mono font-bold text-[#1B1F3B]/60 uppercase tracking-widest block mb-3">
            // COMMUNITY GUILD
          </span>

          <h2 className="text-5xl sm:text-7xl md:text-8xl font-extrabold font-space tracking-tight text-[#1B1F3B] uppercase leading-none">
            DIFFERENT MINDS.<br />ONE ORBIT.
          </h2>

          <p className="text-lg md:text-xl font-space font-bold text-[#1B1F3B]/80 mt-6 tracking-wide">
            Developers. Designers. Creators. Communicators.
          </p>
        </div>

        {/* Quiet Horizontal Role List */}
        <div className="border-t border-b border-[#1B1F3B]/20 divide-y divide-[#1B1F3B]/20">
          {roles.map((role) => (
            <div
              key={role.title}
              className="py-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-space uppercase text-[#1B1F3B]">
                  {role.title}
                </h3>
                <p className="text-sm font-jakarta text-[#1B1F3B]/70 mt-1">
                  {role.desc}
                </p>
              </div>

              <span className="text-xs font-mono font-bold text-[#1B1F3B]/60 uppercase tracking-widest">
                {role.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
