import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';
import { StarField } from './space/StarField';

interface ProcessStep {
  num: string;
  phase: string;
  headline: string;
  desc: string;
}

const steps: ProcessStep[] = [
  {
    num: '01',
    phase: 'DISCOVER',
    headline: 'Listen first',
    desc: 'We understand your idea, goals, audience and what you want to achieve.',
  },
  {
    num: '02',
    phase: 'DEFINE',
    headline: 'Find the direction',
    desc: 'We shape the concept, define the requirements and create a clear path forward.',
  },
  {
    num: '03',
    phase: 'CREATE',
    headline: 'Bring it to life',
    desc: 'Design, development, content and creativity come together to build the experience.',
  },
  {
    num: '04',
    phase: 'REFINE',
    headline: 'Make it better',
    desc: 'We test, improve and fine-tune every detail until everything feels right.',
  },
  {
    num: '05',
    phase: 'LAUNCH',
    headline: 'Put it out there',
    desc: 'Your idea is ready to leave the orbit and reach the people it was made for.',
  },
];

const STEP_INTERVAL = 3000;

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [panelKey, setPanelKey] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pausedRef = useRef(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    timerRef.current = setInterval(() => {
      if (!pausedRef.current) {
        setActiveStep((prev) => (prev + 1) % steps.length);
      }
    }, STEP_INTERVAL);
  }, [clearTimer]);

  useEffect(() => {
    startTimer();
    return clearTimer;
  }, [startTimer, clearTimer]);

  const handleMouseEnter = useCallback(() => {
    pausedRef.current = true;
    setIsPaused(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    pausedRef.current = false;
    setIsPaused(false);
    startTimer();
  }, [startTimer]);

  const handleStepClick = useCallback(
    (index: number) => {
      setActiveStep(index);
      setPanelKey((k) => k + 1);
      startTimer();
    },
    [startTimer],
  );

  // Bump panelKey on step change for re-triggering the entrance animation
  const prevStepRef = useRef(activeStep);
  useEffect(() => {
    if (prevStepRef.current !== activeStep) {
      setPanelKey((k) => k + 1);
      prevStepRef.current = activeStep;
    }
  }, [activeStep]);

  // Respect prefers-reduced-motion
  const prefersReduced = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  ).current;

  return (
    <section
      id="process"
      className="section-editorial overflow-hidden relative"
      style={{ paddingBottom: 'clamp(2.5rem, 6vw, 5rem)' }}
    >
      <StarField count={40} className="opacity-40" />

      {/* Nebula glow */}
      <div
        className="glow-orb w-[500px] h-[500px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ background: 'var(--accent)', opacity: 0.04 }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mb-12 lg:mb-16">
          <ScrollReveal delay={0}>
            <div className="section-label mb-6">
              <span className="label-num" style={{ color: 'var(--accent)' }}>
                06
              </span>
              <span
                className="label-divider"
                style={{ background: 'var(--process-track)' }}
              />
              <span style={{ color: 'var(--text-muted)' }}>PROCESS</span>
            </div>
          </ScrollReveal>

          <AnimatedText
            as="h2"
            text="From idea to orbit."
            className="font-space font-bold leading-[1.12]"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              letterSpacing: '-0.03em',
              color: 'var(--text)',
            }}
            delayStep={45}
          />

          <ScrollReveal delay={250}>
            <p
              className="text-[1rem] sm:text-[1.0625rem] font-jakarta mt-5 max-w-xl leading-[1.65]"
              style={{ color: 'var(--text-secondary)' }}
            >
              Every great project starts with an idea. We help you take it from a
              thought to something people can actually experience.
            </p>
          </ScrollReveal>
        </div>

        {/* ─── STEPPER ─── */}
        <ScrollReveal delay={150}>
          <div
            className="process-stepper"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* Progress track */}
            <div className="process-stepper__track">
              <div
                className="process-stepper__track-fill"
                style={{
                  width: `${(activeStep / (steps.length - 1)) * 100}%`,
                }}
              />
            </div>

            {/* Step indicators */}
            <div className="process-stepper__indicators">
              {steps.map((step, index) => {
                const isActive = index === activeStep;
                const isCompleted = index < activeStep;

                return (
                  <button
                    key={step.num}
                    onClick={() => handleStepClick(index)}
                    className={`process-stepper__dot${isActive ? ' process-stepper__dot--active' : ''}${isCompleted ? ' process-stepper__dot--completed' : ''}`}
                    aria-label={`Step ${step.num}: ${step.phase}`}
                  >
                    <span className="process-stepper__dot-inner" />
                  </button>
                );
              })}
            </div>

            {/* Phase labels (desktop) */}
            <div className="process-stepper__labels">
              {steps.map((step, index) => {
                const isActive = index === activeStep;
                const isCompleted = index < activeStep;

                return (
                  <button
                    key={step.num}
                    onClick={() => handleStepClick(index)}
                    className={`process-stepper__label${isActive ? ' process-stepper__label--active' : ''}${isCompleted ? ' process-stepper__label--completed' : ''}`}
                  >
                    {step.phase}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active step content panel */}
          <div className="process-panel">
            <div
              className="process-panel__content"
              key={panelKey}
              style={
                prefersReduced
                  ? undefined
                  : {
                      animation: 'panelFadeIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards',
                    }
              }
            >
              <div className="process-panel__header">
                <span className="process-panel__num">{steps[activeStep].num}</span>
                <span className="process-panel__phase">{steps[activeStep].phase}</span>
              </div>
              <h3 className="process-panel__headline">{steps[activeStep].headline}</h3>
              <p className="process-panel__desc">{steps[activeStep].desc}</p>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom CTA */}
        <ScrollReveal delay={300}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mt-8 lg:mt-10">
            <div>
              <h3
                className="text-[1.375rem] font-space font-bold uppercase tracking-tight mb-2"
                style={{ color: 'var(--text)' }}
              >
                From a simple idea to something real.
              </h3>
              <p
                className="text-[0.8125rem] font-space font-medium uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                That's the pluto way.
              </p>
            </div>
            <a href="mailto:startwithpluto@gmail.com" className="btn-white shrink-0">
              <span>LAUNCH WITH PLUTO</span>
              <div className="btn-arrow">
                <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
              </div>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
