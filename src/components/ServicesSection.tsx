import React, { useRef, useCallback } from 'react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';
import { SectionAtmosphere } from './space/SectionAtmosphere';

interface BentoCardProps {
  num: string;
  title: string;
  desc: string;
  image: string;
  className?: string;
}

function BentoCard({ num, title, desc, image, className = '' }: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  }, []);

  return (
    <div
      ref={cardRef}
      className={`bento-card ${className}`}
      onMouseMove={onMouseMove}
    >
      <div className="bento-card-image-wrap">
        <img src={image} alt={title} className="bento-card-image" loading="lazy" />
        <div className="bento-card-image-overlay" />
      </div>
      <div className="bento-card-glow" />
      <div className="bento-card-content">
        <span className="bento-card-num">{num}</span>
        <div className="bento-card-text">
          <h3 className="bento-card-title">{title}</h3>
          <p className="bento-card-desc">{desc}</p>
        </div>
        <div className="bento-card-cta">
          <span className="bento-card-cta-text">EXPLORE NOW</span>
          <svg className="bento-card-cta-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

const SERVICES = [
  { num: '01', title: 'Websites & Digital Experiences', desc: 'Landing pages, business portals, web applications, and immersive digital experiences.', image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop' },
  { num: '02', title: 'Design & Creativity', desc: 'UI/UX systems, visual direction, design systems, and digital brand identities.', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop' },
  { num: '03', title: 'Content & Editing', desc: 'Motion graphics, editorial storytelling, video, and rich media.', image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=800&auto=format&fit=crop' },
  { num: '04', title: 'Development', desc: 'Frontend engineering, backend systems, APIs, and scalable web applications.', image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800&auto=format&fit=crop' },
  { num: '05', title: 'Brand & Identity', desc: 'Visual identities, creative direction, and cohesive digital branding.', image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=800&auto=format&fit=crop' },
  { num: '06', title: 'Strategy & Consulting', desc: 'Product strategy, digital direction, research, and experience planning.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop' },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="section-editorial overflow-hidden relative"
      style={{ backgroundColor: 'var(--bg)', paddingTop: 'clamp(2rem, 4vw, 4rem)' }}
    >
      <SectionAtmosphere glowColor="var(--purple)" glowPosition="left" />

      <div className="section-container relative z-10">
        <div className="max-w-4xl">
          <ScrollReveal delay={0}>
            <div className="section-label mb-6">
              <span className="label-num">02</span>
              <span className="label-divider" />
              <span>SERVICES</span>
            </div>
          </ScrollReveal>

          <AnimatedText
            as="h2"
            text="What we can build for you."
            className="font-space font-bold leading-[1.12]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em', color: 'var(--text)' }}
            delayStep={40}
          />

          <ScrollReveal delay={250}>
            <p className="text-[1rem] sm:text-[1.0625rem] font-jakarta mt-5 max-w-xl leading-[1.65]"
               style={{ color: 'var(--text-secondary)' }}>
              From the first idea to the final experience, we bring the people, creativity and technology to make it happen.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={200} className="mt-10 md:mt-12">
          <div className="bento-grid">
            <BentoCard num={SERVICES[0].num} title={SERVICES[0].title} desc={SERVICES[0].desc} image={SERVICES[0].image} className="bento-item-1" />
            <BentoCard num={SERVICES[1].num} title={SERVICES[1].title} desc={SERVICES[1].desc} image={SERVICES[1].image} className="bento-item-2" />
            <BentoCard num={SERVICES[2].num} title={SERVICES[2].title} desc={SERVICES[2].desc} image={SERVICES[2].image} className="bento-item-3" />
            <BentoCard num={SERVICES[3].num} title={SERVICES[3].title} desc={SERVICES[3].desc} image={SERVICES[3].image} className="bento-item-4" />
            <BentoCard num={SERVICES[4].num} title={SERVICES[4].title} desc={SERVICES[4].desc} image={SERVICES[4].image} className="bento-item-5" />
            <BentoCard num={SERVICES[5].num} title={SERVICES[5].title} desc={SERVICES[5].desc} image={SERVICES[5].image} className="bento-item-6" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ServicesSection;
