import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';

export const MissionClaimSection: React.FC = () => {
  const principles = [
    {
      num: '01',
      title: 'CREATE',
      tag: 'EXPERIENCES',
      desc: 'Turn ideas into experiences people can see, use and remember.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
      accentBadge: 'bg-[#C5E838] text-[#10143A]',
    },
    {
      num: '02',
      title: 'COLLABORATE',
      tag: 'ONE ORBIT',
      desc: 'Bring different minds, skills and perspectives into one orbit.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop',
      accentBadge: 'bg-white text-[#10143A]',
    },
    {
      num: '03',
      title: 'EXPLORE',
      tag: 'INNOVATION',
      desc: 'Experiment with technology, design and new ways of thinking.',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop',
      accentBadge: 'bg-[#A9D9D4] text-[#10143A]',
    },
    {
      num: '04',
      title: 'GROW',
      tag: 'EVOLUTION',
      desc: 'Learn from every project and make the next one better.',
      image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=800&auto=format&fit=crop',
      accentBadge: 'bg-[#C5E838] text-[#10143A]',
    },
  ];

  return (
    <section
      id="mission"
      className="w-full relative py-32 sm:py-48 bg-[#E4E3DF] text-[#1B1F3B] border-t border-[#1B1F3B]/10 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="w-full max-w-[92rem] mx-auto px-6 flex flex-col items-center">
        
        {/* Top Header Section with OUR MISSION Badge */}
        <div className="w-full max-w-5xl mx-auto text-center mb-16 flex flex-col items-center">
          <ScrollReveal delay={0}>
            <span className="text-xs font-mono font-extrabold tracking-widest text-[#10143A] uppercase px-4 py-1.5 rounded-full border-2 border-[#10143A]/20 bg-white/60 mb-6 block">
              OUR MISSION
            </span>
          </ScrollReveal>

          <AnimatedText
            as="h2"
            text="WE TURN IDEAS INTO SOMETHING REAL."
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold font-space tracking-tight text-[#10143A] uppercase leading-[0.92] text-center"
            delayStep={50}
          />

          <ScrollReveal delay={200}>
            <div className="mt-8 max-w-3xl space-y-4 text-center">
              <p className="text-lg sm:text-2xl font-space font-bold uppercase text-[#10143A]/90">
                We believe every great idea starts with a spark.
              </p>
              <p className="text-base sm:text-lg font-jakarta font-medium text-[#10143A]/80 leading-relaxed">
                Our mission is to bring technology, creativity and people together to transform that spark into digital experiences that are meaningful, useful and built to last.
              </p>
              <p className="text-sm sm:text-base font-jakarta font-semibold text-[#10143A]/70">
                We don't just want to build what's expected. <span className="font-extrabold text-[#10143A]">We want to explore what's possible.</span>
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* 4 Principles Poster Cards */}
        <ScrollReveal delay={250} className="w-full mb-32">
          <div className="w-full max-w-7xl mx-auto mb-6 text-left">
            <span className="text-xs font-mono font-extrabold tracking-widest text-[#10143A]/60 uppercase block">
              OUR PRINCIPLES
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {principles.map((item) => (
              <div
                key={item.num}
                className="relative rounded-3xl overflow-hidden shadow-xl border-2 border-[#10143A]/15 bg-[#10143A] group h-[440px] sm:h-[480px] flex flex-col justify-between p-7 sm:p-8 hover:-translate-y-2 transition-all duration-500 cursor-pointer"
              >
                {/* Background Full Image with Dark Radial Overlay */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-40 group-hover:opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10143A] via-[#10143A]/70 to-black/40 z-10" />
                </div>

                {/* Top Header inside Card */}
                <div className="relative z-20 flex items-center justify-between">
                  <span className={`text-xs font-mono font-extrabold px-3 py-1 rounded-full shadow-md ${item.accentBadge}`}>
                    {item.num}
                  </span>
                  <span className="text-[10px] font-mono font-extrabold tracking-widest text-slate-300 uppercase px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
                    {item.tag}
                  </span>
                </div>

                {/* Bottom Content inside Card */}
                <div className="relative z-20 flex flex-col pt-12 border-t border-white/15">
                  <h4 className="text-xl sm:text-2xl font-space font-extrabold text-white uppercase tracking-tight leading-snug mb-3">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm font-jakarta text-slate-200 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Final Statement (ONE IDEA. MANY POSSIBILITIES.) */}
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center mt-16 relative z-20 border-t-2 border-[#10143A]/15 pt-24">
          <ScrollReveal delay={0}>
            <AnimatedText
              as="h3"
              text="ONE IDEA."
              className="text-4xl sm:text-6xl md:text-8xl font-extrabold font-space tracking-tight text-[#10143A] uppercase leading-[0.92] text-center"
              delayStep={60}
            />
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-2xl sm:text-4xl md:text-5xl font-space font-extrabold uppercase tracking-widest text-[#10143A] mt-6 text-center leading-snug">
              MANY POSSIBILITIES.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={350}>
            <div className="mt-12">
              <a
                href="mailto:hello@pluto.community"
                className="inline-flex items-center gap-4 px-8 py-4 sm:px-10 sm:py-5 rounded-full bg-[#10143A] text-white font-space font-extrabold text-sm sm:text-base uppercase tracking-wider hover:bg-[#0A0D28] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group shadow-xl"
              >
                <span>EXPLORE WITH US</span>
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
