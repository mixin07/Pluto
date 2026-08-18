import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';

export const ServicesSection: React.FC = () => {
  const services = [
    {
      num: '01',
      category: 'CAPABILITY // 01',
      title: 'WEBSITES & DIGITAL EXPERIENCES',
      description: 'We design and develop modern websites, landing pages, portfolios and digital experiences built around your goals.',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=600&auto=format&fit=crop',
      offsetClass: 'lg:mt-0',
    },
    {
      num: '02',
      category: 'CAPABILITY // 02',
      title: 'DESIGN & CREATIVITY',
      description: 'From UI/UX and visual direction to creative concepts, we turn ideas into experiences that look and feel different.',
      image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=600&auto=format&fit=crop',
      offsetClass: 'lg:mt-24',
    },
    {
      num: '03',
      category: 'CAPABILITY // 03',
      title: 'CONTENT & EDITING',
      description: 'We help shape the content behind the experience — visuals, edits, storytelling and digital media.',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=600&auto=format&fit=crop',
      offsetClass: 'lg:mt-0',
    },
    {
      num: '04',
      category: 'CAPABILITY // 04',
      title: 'PR & SOCIAL MEDIA',
      description: 'We help ideas reach the right audience through digital presence, communication and social media.',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=600&auto=format&fit=crop',
      offsetClass: 'lg:mt-24',
    },
    {
      num: '05',
      category: 'CAPABILITY // 05',
      title: 'COLLABORATION & TEAMWORK',
      description: 'Developers, designers and creators working together to take an idea from concept to reality.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop',
      offsetClass: 'lg:mt-0',
    },
  ];

  return (
    <section
      id="services"
      className="w-full relative pt-32 sm:pt-48 pb-24 bg-[#E4E3DF] text-[#1B1F3B] border-t border-[#1B1F3B]/10 flex flex-col items-center overflow-hidden"
    >
      <div className="w-full max-w-[90rem] mx-auto px-6 flex flex-col items-center">
        
        {/* Section Header */}
        <div className="w-full max-w-4xl mx-auto text-center flex flex-col items-center mb-24">
          <AnimatedText
            as="h2"
            text="WE GOT YOU COVERED."
            className="text-6xl sm:text-8xl md:text-9xl xl:text-[8rem] font-extrabold font-space tracking-tight text-[#1B1F3B] uppercase leading-none text-center"
            delayStep={60}
          />

          <ScrollReveal delay={200}>
            <p className="text-lg sm:text-xl md:text-2xl font-space font-bold uppercase tracking-tight text-[#1B1F3B]/80 mt-8 text-center leading-snug max-w-3xl">
              FROM THE FIRST IDEA TO THE FINAL EXPERIENCE,<br className="hidden sm:inline" />
              WE BRING THE PEOPLE, CREATIVITY AND TECHNOLOGY<br className="hidden sm:inline" />
              TO MAKE IT HAPPEN.
            </p>
          </ScrollReveal>
        </div>

        {/* 5 Alternating Up/Down Side-by-Side Picture Cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-5 items-start relative z-10 mb-20">
          {services.map((service, index) => (
            <ScrollReveal
              key={service.num}
              delay={index * 100}
              className={`w-full ${service.offsetClass} group`}
            >
              <div className="flex flex-col space-y-4">
                
                {/* Compact Media Card */}
                <div className="w-full aspect-[3/4.2] rounded-2xl overflow-hidden bg-[#10143A] relative shadow-md group-hover:shadow-2xl transition-all duration-500 border border-[#1B1F3B]/10">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-90 group-hover:opacity-100"
                  />

                  {/* Oversized Numeral Badge Overlay */}
                  <div className="absolute top-3 left-4 text-4xl sm:text-5xl font-extrabold font-space text-white/90 drop-shadow-md select-none">
                    {service.num}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[9px] font-mono text-white uppercase tracking-widest border border-white/10 text-center truncate">
                    {service.category}
                  </div>
                </div>

                {/* Typography & Copy */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-space uppercase tracking-tight text-[#1B1F3B] leading-tight mb-2 group-hover:translate-x-1 transition-transform duration-300">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-jakarta text-[#1B1F3B]/75 leading-relaxed mb-3 line-clamp-3">
                    {service.description}
                  </p>

                  <a
                    href="mailto:hello@pluto.community"
                    className="inline-flex items-center gap-1.5 text-[11px] font-space font-bold uppercase tracking-widest text-[#1B1F3B] hover:opacity-60 transition-opacity border-b border-[#1B1F3B] pb-0.5"
                  >
                    <span>EXPLORE</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </a>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Lowered Standalone Climax Block (Stacked Lines & Generous Top Clearance) */}
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center mt-[350px] sm:mt-[450px] mb-24 relative z-20">
          
          {/* Stacked Line Headline */}
          <div className="flex flex-col items-center text-center">
            <AnimatedText
              as="h3"
              text="ONE IDEA."
              className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-extrabold font-space tracking-tight text-[#1B1F3B] uppercase leading-[0.9] text-center"
              delayStep={80}
            />
            <AnimatedText
              as="h3"
              text="MANY DIRECTIONS."
              className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-extrabold font-space tracking-tight text-[#10143A] uppercase leading-[0.9] text-center mt-2"
              delayStep={80}
            />
          </div>

          {/* Subtitle Statement */}
          <ScrollReveal delay={200}>
            <p className="text-xl sm:text-3xl font-space font-bold uppercase tracking-tight text-[#1B1F3B]/85 mt-10 max-w-3xl text-center leading-snug">
              EVERYTHING YOU NEED TO TAKE AN IDEA BEYOND ORDINARY.
            </p>
          </ScrollReveal>

          {/* Action Button */}
          <ScrollReveal delay={350}>
            <div className="mt-14">
              <a
                href="mailto:hello@pluto.community"
                className="inline-flex items-center gap-4 px-8 py-4 sm:px-10 sm:py-5 rounded-full bg-[#10143A] text-white font-space font-extrabold text-sm sm:text-base uppercase tracking-wider hover:bg-[#0A0D28] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group shadow-xl"
              >
                <span>START WITH US</span>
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
