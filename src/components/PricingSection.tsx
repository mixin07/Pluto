import React from 'react';
import { ArrowUpRight, Check, Rocket } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';
import { ElectricBorder } from './ui/ElectricBorder';

interface PricingTier {
  id: string;
  num: string;
  name: string;
  price: string;
  tagline: string;
  desc: string;
  features: string[];
  estimate: string;
  buttonText: string;
  isPopular?: boolean;
}

export const PricingSection: React.FC = () => {
  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
  };

  const tiers: PricingTier[] = [
    {
      id: 'starter',
      num: '01',
      name: 'STARTER ORBIT',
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
    },
    {
      id: 'creative',
      num: '02',
      name: 'CREATIVE ORBIT',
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
      isPopular: true,
    },
    {
      id: 'pluto',
      num: '03',
      name: 'PLUTO ORBIT',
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
    },
  ];

  return (
    <section
      id="pricing"
      className="section-editorial overflow-hidden relative"
      style={{ backgroundColor: 'var(--bg)', paddingTop: 'clamp(2.5rem, 6vw, 5rem)', paddingBottom: 'clamp(2rem, 4vw, 3rem)' }}
    >
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mb-12 lg:mb-16">
          <ScrollReveal delay={0}>
            <div className="section-label mb-6">
              <span className="label-num">07</span>
              <span className="label-divider" />
              <span>PRICING</span>
            </div>
          </ScrollReveal>

          <AnimatedText
            as="h2"
            text="Find your orbit."
            className="font-space font-bold leading-[1.12]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em', color: 'var(--text)' }}
            delayStep={45}
          />

          <ScrollReveal delay={250}>
            <p className="text-[1rem] sm:text-[1.0625rem] font-jakarta mt-5 max-w-xl leading-[1.65]"
               style={{ color: 'var(--text-secondary)' }}>
              Every idea is different. Choose a starting point, and we'll take it from there.
            </p>
          </ScrollReveal>
        </div>

        {/* Pricing Cards */}
        <ScrollReveal delay={150} className="mb-16 lg:mb-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">

            {/* Starter */}
            <div className="md:col-span-3 flex flex-col">
              <ElectricBorder borderRadius={16} color="#5AA9E6">
                <div style={{
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  height: 620,
                  minHeight: 620,
                  boxSizing: 'border-box',
                }}>
                  <div className="p-6 flex flex-col flex-1 overflow-hidden">
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-[0.625rem] font-mono tracking-widest uppercase"
                            style={{ color: 'var(--text-muted)' }}>
                        TIER {tiers[0].num}
                      </span>
                      <span className="text-[0.5625rem] font-mono tracking-widest uppercase"
                            style={{ color: 'var(--border)' }}>
                        {tiers[0].estimate}
                      </span>
                    </div>

                    <h3 className="text-[0.6875rem] font-mono tracking-wider uppercase mb-1"
                        style={{ color: 'var(--text-muted)' }}>
                      {tiers[0].name}
                    </h3>
                    <div className="text-[1.75rem] font-space font-bold tracking-tight mb-4"
                         style={{ color: 'var(--text)' }}>
                      {tiers[0].price}
                    </div>

                    <p className="text-[0.8125rem] font-jakarta leading-[1.5] mb-5"
                       style={{ color: 'var(--text-secondary)' }}>
                      {tiers[0].tagline}
                    </p>

                    <div className="pt-4 space-y-2.5 flex-1"
                         style={{ borderTop: '1px solid var(--border-light)' }}>
                      {tiers[0].features.slice(0, 5).map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5">
                          <div className="w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                               style={{ background: 'rgba(195,74,54,0.1)', color: 'var(--accent)' }}>
                            <Check className="w-2 h-2 stroke-[3]" />
                          </div>
                          <span className="text-[0.8125rem] font-jakarta leading-snug"
                                style={{ color: 'var(--text-secondary)' }}>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="px-6 pb-7">
                    <button onClick={scrollToContact}
                            className="flex items-center justify-center gap-2.5 rounded-full font-space font-semibold text-[0.875rem] tracking-[0.06em] uppercase transition-all duration-300 cursor-pointer"
                            style={{
                              width: '100%',
                              height: 54,
                              boxSizing: 'border-box',
                              padding: '0 28px',
                              background: 'transparent',
                              color: 'var(--text)',
                              border: '1.5px solid var(--text)',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = 'var(--text)';
                              e.currentTarget.style.color = 'var(--bg)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = 'transparent';
                              e.currentTarget.style.color = 'var(--text)';
                            }}>
                      <span>{tiers[0].buttonText}</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                    </button>
                  </div>
                </div>
              </ElectricBorder>
            </div>

            {/* Creative — Featured */}
            <div className="md:col-span-5 flex flex-col relative">
              <ElectricBorder borderRadius={16} color="#5AA9E6" intensity="prominent">
                <div style={{
                  background: 'var(--card-dark-bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  color: 'var(--card-dark-text)',
                  height: 620,
                  minHeight: 620,
                  boxSizing: 'border-box',
                }}>
                  {/* Galaxy gradient glow */}
                  <div className="absolute inset-0 opacity-20 pointer-events-none rounded-[16px]"
                       style={{
                         background: 'radial-gradient(ellipse at top right, var(--accent) 0%, var(--purple-dark) 50%, transparent 70%)',
                       }} />

                  <div className="p-7 sm:p-8 flex flex-col flex-1 relative z-10 overflow-hidden">
                    <div className="flex items-center justify-between mb-5">
                      <div className="inline-block px-2.5 py-0.5 rounded-full font-mono font-medium text-[0.5625rem] uppercase tracking-widest"
                           style={{ background: 'var(--accent)', color: 'white' }}>
                        MOST POPULAR
                      </div>
                      <span className="text-[0.5625rem] font-mono tracking-widest uppercase"
                            style={{ color: 'rgba(247,245,240,0.3)' }}>
                        {tiers[1].estimate}
                      </span>
                    </div>

                    <h3 className="text-[0.6875rem] font-mono tracking-wider uppercase mb-1"
                        style={{ color: 'rgba(247,245,240,0.35)' }}>
                      {tiers[1].name}
                    </h3>
                    <div className="text-[2.25rem] font-space font-bold tracking-tight mb-4"
                         style={{ color: 'var(--card-dark-text)' }}>
                      {tiers[1].price}
                    </div>

                    <p className="text-[0.9375rem] font-jakarta leading-[1.5] mb-5"
                       style={{ color: 'rgba(247,245,240,0.5)' }}>
                      {tiers[1].tagline}
                    </p>
                    <p className="text-[0.8125rem] font-jakarta leading-[1.5] mb-6"
                       style={{ color: 'rgba(247,245,240,0.35)' }}>
                      {tiers[1].desc}
                    </p>

                    <div className="pt-4 space-y-2.5 flex-1"
                         style={{ borderTop: '1px solid rgba(247,245,240,0.08)' }}>
                      {tiers[1].features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5">
                          <div className="w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                               style={{ background: 'rgba(195,74,54,0.2)', color: 'var(--accent)' }}>
                            <Check className="w-2 h-2 stroke-[3]" />
                          </div>
                          <span className="text-[0.8125rem] font-jakarta leading-snug"
                                style={{ color: 'rgba(247,245,240,0.55)' }}>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="px-7 pb-7">
                    <button onClick={scrollToContact}
                            className="flex items-center justify-center gap-2.5 rounded-full font-space font-semibold text-[0.875rem] tracking-[0.06em] uppercase transition-all duration-300 cursor-pointer"
                            style={{
                              width: '100%',
                              height: 54,
                              boxSizing: 'border-box',
                              padding: '0 28px',
                              background: 'var(--card-dark-text)',
                              color: 'var(--card-dark-bg)',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = 'var(--accent)';
                              e.currentTarget.style.color = 'white';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = 'var(--card-dark-text)';
                              e.currentTarget.style.color = 'var(--card-dark-bg)';
                            }}>
                      <span>{tiers[1].buttonText}</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                    </button>
                  </div>
                </div>
              </ElectricBorder>
            </div>

            {/* Pluto Orbit */}
            <div className="md:col-span-4 flex flex-col">
              <ElectricBorder borderRadius={16} color="#5AA9E6">
                <div style={{
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  height: 620,
                  minHeight: 620,
                  boxSizing: 'border-box',
                }}>
                  <div className="p-6 sm:p-7 flex flex-col flex-1 overflow-hidden">
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-[0.625rem] font-mono tracking-widest uppercase"
                            style={{ color: 'var(--text-muted)' }}>
                        TIER {tiers[2].num}
                      </span>
                      <span className="text-[0.5625rem] font-mono tracking-widest uppercase"
                            style={{ color: 'var(--border)' }}>
                        {tiers[2].estimate}
                      </span>
                    </div>

                    <h3 className="text-[0.6875rem] font-mono tracking-wider uppercase mb-1"
                        style={{ color: 'var(--text-muted)' }}>
                      {tiers[2].name}
                    </h3>
                    <div className="text-[1.75rem] font-space font-bold tracking-tight mb-4"
                         style={{ color: 'var(--text)' }}>
                      {tiers[2].price}
                    </div>

                    <p className="text-[0.8125rem] font-jakarta leading-[1.5] mb-5"
                       style={{ color: 'var(--text-secondary)' }}>
                      {tiers[2].tagline}
                    </p>

                    <div className="pt-4 space-y-2.5 flex-1"
                         style={{ borderTop: '1px solid var(--border-light)' }}>
                      {tiers[2].features.slice(0, 6).map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5">
                          <div className="w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                               style={{ background: 'rgba(132,94,194,0.1)', color: 'var(--purple)' }}>
                            <Check className="w-2 h-2 stroke-[3]" />
                          </div>
                          <span className="text-[0.8125rem] font-jakarta leading-snug"
                                style={{ color: 'var(--text-secondary)' }}>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-7">
                    <button onClick={scrollToContact}
                            className="flex items-center justify-center gap-2.5 rounded-full font-space font-semibold text-[0.875rem] tracking-[0.06em] uppercase transition-all duration-300 cursor-pointer"
                            style={{
                              width: '100%',
                              height: 54,
                              boxSizing: 'border-box',
                              padding: '0 28px',
                              background: 'transparent',
                              color: 'var(--text)',
                              border: '1.5px solid var(--text)',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = 'var(--text)';
                              e.currentTarget.style.color = 'var(--bg)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = 'transparent';
                              e.currentTarget.style.color = 'var(--text)';
                            }}>
                      <span>{tiers[2].buttonText}</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                    </button>
                  </div>
                </div>
              </ElectricBorder>
            </div>

          </div>
        </ScrollReveal>

        {/* Custom Quote Banner */}
        <ScrollReveal delay={250}>
          <div className="rounded-[14px] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative overflow-hidden"
               style={{ background: 'var(--card-dark-bg)', color: 'var(--card-dark-text)' }}>
            {/* Gradient glow */}
            <div className="absolute inset-0 opacity-10 pointer-events-none"
                 style={{ background: 'radial-gradient(ellipse at left, var(--accent) 0%, transparent 60%)' }} />

            <div className="max-w-2xl relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono font-medium text-[0.625rem] uppercase tracking-widest mb-4"
                   style={{ background: 'rgba(195,74,54,0.15)', color: 'var(--accent)' }}>
                <Rocket className="w-3 h-3" />
                <span>CUSTOM ORBIT</span>
              </div>

              <h3 className="text-[1.25rem] sm:text-[1.5rem] font-space font-bold uppercase tracking-tight mb-3 leading-[1.15]">
                YOUR IDEA DOESN'T FIT A PACKAGE?
              </h3>

              <p className="text-[0.875rem] sm:text-[0.9375rem] font-jakarta leading-[1.6] mb-3"
                 style={{ color: 'rgba(247,245,240,0.5)' }}>
                That's exactly what we want to hear. For large websites, web applications, unique digital products or completely custom experiences, we'll create a package around your requirements.
              </p>

              <p className="text-[0.6875rem] font-mono font-medium tracking-[0.12em] uppercase"
                 style={{ color: 'var(--accent)' }}>
                TELL US WHAT YOU'RE BUILDING.
              </p>
            </div>

            <div className="shrink-0 relative z-10">
              <button onClick={scrollToContact} className="btn-white">
                <span>REQUEST CUSTOM QUOTE</span>
                <div className="btn-arrow">
                  <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                </div>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
