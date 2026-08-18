import React from 'react';
import { AnimatedText } from './AnimatedText';

export const IntroSection: React.FC = () => {
  return (
    <section
      id="about"
      className="w-full relative pt-44 sm:pt-56 pb-36 bg-[#E4E3DF] text-[#1B1F3B] border-t border-[#1B1F3B]/10 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto px-6 flex flex-col items-center text-center">
        
        {/* Kinetic Word-by-Word Scroll Reveal Headline */}
        <AnimatedText
          as="h2"
          text="EXPERIENCE WEB DEVELOPMENT SERVICES LIKE NEVER BEFORE."
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[7.5rem] font-extrabold font-space tracking-tight text-[#1B1F3B] uppercase leading-[0.93] max-w-6xl mx-auto text-center"
          delayStep={70}
          threshold={0.05}
        />

        {/* Subtitle Word-by-Word Kinetic Scroll Reveal */}
        <div className="mt-14 max-w-4xl mx-auto text-center">
          <AnimatedText
            as="p"
            text="We combine development, design, creativity and collaboration to create digital experiences that people remember."
            className="text-2xl sm:text-3xl md:text-4xl font-jakarta font-medium text-[#1B1F3B]/85 text-center leading-relaxed"
            delayStep={35}
            threshold={0.05}
          />
        </div>

      </div>
    </section>
  );
};
