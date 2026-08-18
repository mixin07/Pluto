import React from 'react';
import { ArrowUpRight, Check, Sparkles, Orbit, Rocket } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';

interface PricingTier {
  id: string;
  icon: string;
  name: string;
  price: string;
  tagline: string;
  desc: string;
  features: string[];
  estimate: string;
  buttonText: string;
  topBannerBg: string;
  isPopular?: boolean;
}

export const PricingSection: React.FC = () => {
  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const tiers: PricingTier[] = [
    {
      id: 'starter',
      icon: '🌑',
      name: '01 — STARTER ORBIT',
      price: '₹7,999+',
      tagline: 'For ideas getting off the ground.',
      desc: 'Perfect for portfolios, personal brands, creators and simple business websites.',
      features: [
        'Custom responsive website',
        'Up to 5 sections/pages',
        'Modern UI design',
        'Mobile responsive',
        'Contact form',
        'Basic animations',
        'Social media integration',
        'Deployment support',
      ],
      estimate: 'EST. 5–7 DAYS',
      buttonText: 'GET STARTED',
      topBannerBg: 'bg-[#FF6B4A]',
    },
    {
      id: 'creative',
      icon: '🪐',
      name: '02 — CREATIVE ORBIT',
      price: '₹14,999+',
      tagline: 'For brands ready to stand out.',
      desc: 'For businesses, startups and creators who want a stronger digital presence.',
      features: [
        'Everything in Starter Orbit',
        'Custom UI/UX design',
        'Up to 8–10 pages',
        'Advanced animations',
        'Interactive sections',
        'Dynamic content',
        'Basic SEO setup',
        'Performance optimization',
        'Deployment & launch support',
      ],
      estimate: 'EST. 7–14 DAYS',
      buttonText: 'CHOOSE THIS ORBIT',
      topBannerBg: 'bg-[#10143A]',
      isPopular: true,
    },
    {
      id: 'pluto',
      icon: '🌌',
      name: '03 — PLUTO ORBIT',
      price: '₹29,999+',
      tagline: 'For ideas beyond ordinary.',
      desc: 'A completely custom digital experience built around your vision.',
      features: [
        'Everything in Creative Orbit',
        'Full custom UI/UX',
        'Full-stack development',
        'Advanced scroll interactions',
        '3D / immersive experiences',
        'Custom functionality',
        'Database / API integration',
        'Advanced performance optimization',
        'SEO setup',
        'Post-launch support',
      ],
      estimate: 'EST. 14–30+ DAYS',
      buttonText: 'BUILD WITH PLUTO',
      topBannerBg: 'bg-[#F2B824]',
    },
  ];

  return (
    <section
      id="pricing"
      className="w-full relative py-32 sm:py-48 bg-[#E4E3DF] text-[#1B1F3B] border-t border-[#1B1F3B]/10 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="w-full max-w-[90rem] mx-auto px-6 flex flex-col items-center">
        
        {/* Section Header */}
        <div className="w-full max-w-5xl mx-auto text-center flex flex-col items-center mb-24">
          <ScrollReveal delay={0}>
            <span className="text-xs font-mono font-extrabold tracking-widest text-[#10143A] uppercase px-4 py-1.5 rounded-full border-2 border-[#10143A]/20 bg-white/60 mb-6 block">
              💫 PRICING
            </span>
          </ScrollReveal>

          <AnimatedText
            as="h2"
            text="FIND YOUR ORBIT."
            className="text-4xl sm:text-6xl md:text-8xl xl:text-9xl font-extrabold font-space tracking-tight text-[#10143A] uppercase leading-[0.92] text-center"
            delayStep={50}
          />

          <ScrollReveal delay={200}>
            <p className="text-base sm:text-xl font-jakarta font-medium text-[#10143A]/80 mt-8 text-center leading-relaxed max-w-2xl">
              Every idea is different. Choose a starting point, and we'll take it from there.
            </p>
          </ScrollReveal>
        </div>

        {/* 3 Pricing Cards Grid matching attached screenshot reference */}
        <ScrollReveal delay={250} className="w-full max-w-7xl mx-auto mb-28">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className="relative rounded-3xl overflow-hidden bg-white border-2 border-[#10143A]/10 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between group"
              >
                {/* Popular Tag */}
                {tier.isPopular && (
                  <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-[#C5E838] text-[#10143A] font-mono font-extrabold text-[10px] uppercase tracking-widest shadow-md">
                    MOST POPULAR
                  </div>
                )}

                {/* Top Vibrant Visual Frame */}
                <div className={`w-full h-44 sm:h-52 ${tier.topBannerBg} p-7 flex flex-col justify-between relative overflow-hidden text-white`}>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{tier.icon}</span>
                    <span className="text-xs font-mono font-extrabold tracking-widest uppercase opacity-80">
                      {tier.estimate}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs font-mono font-extrabold tracking-wider uppercase block opacity-80 mb-1">
                      {tier.name}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-extrabold font-space tracking-tight">
                      {tier.price}
                    </h3>
                  </div>
                </div>

                {/* Information Card Body */}
                <div className="p-7 sm:p-8 flex flex-col justify-between flex-1 space-y-6">
                  <div>
                    <h4 className="text-base sm:text-lg font-space font-extrabold uppercase text-[#10143A] mb-2 leading-snug">
                      {tier.tagline}
                    </h4>

                    <p className="text-xs sm:text-sm font-jakarta font-medium text-[#10143A]/75 leading-relaxed mb-6">
                      {tier.desc}
                    </p>

                    <div className="space-y-2.5 pt-4 border-t border-[#10143A]/10">
                      <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-[#10143A]/50 block mb-2">
                        INCLUDED IN THIS ORBIT
                      </span>
                      {tier.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5">
                          <div className="w-4 h-4 rounded-full bg-[#10143A]/10 text-[#10143A] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                          <span className="text-xs font-jakarta font-semibold text-[#10143A]/90 leading-tight">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Action Button */}
                  <div className="pt-4 border-t border-[#10143A]/10">
                    <button
                      onClick={scrollToContact}
                      className="w-full inline-flex items-center justify-between px-6 py-4 rounded-2xl bg-[#10143A] text-white font-space font-extrabold text-xs uppercase tracking-wider hover:bg-[#C5E838] hover:text-[#10143A] transition-all duration-300 shadow-md group cursor-pointer active:scale-95"
                    >
                      <span>{tier.buttonText}</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Bottom Custom Orbit Quote Banner */}
        <div className="w-full max-w-7xl mx-auto">
          <ScrollReveal delay={200}>
            <div className="w-full rounded-[2.5rem] bg-[#10143A] text-white p-8 sm:p-14 border border-white/10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5E838] text-[#10143A] font-mono font-extrabold text-xs uppercase tracking-widest mb-4">
                  <Rocket className="w-3.5 h-3.5" />
                  <span>CUSTOM ORBIT</span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-extrabold font-space uppercase tracking-tight mb-3">
                  YOUR IDEA DOESN'T FIT A PACKAGE?
                </h3>

                <p className="text-sm sm:text-base font-jakarta text-slate-300 leading-relaxed font-medium mb-4">
                  That's exactly what we want to hear. For large websites, web applications, unique digital products or completely custom experiences, we'll create a package around your requirements.
                </p>

                <p className="text-xs font-mono font-extrabold tracking-widest text-[#C5E838] uppercase">
                  TELL US WHAT YOU'RE BUILDING.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-3 px-8 py-4 sm:px-10 sm:py-5 rounded-full bg-white text-[#10143A] font-space font-extrabold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#C5E838] hover:shadow-2xl transition-all duration-300 group shadow-xl active:scale-95 cursor-pointer"
                >
                  <span>REQUEST CUSTOM QUOTE</span>
                  <div className="w-7 h-7 rounded-full bg-[#10143A] text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5] text-[#C5E838]" />
                  </div>
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
};
