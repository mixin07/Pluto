import React, { useEffect, useRef, useState, useCallback } from 'react';
import { StarField } from './space/StarField';
import { SpecularButton } from './ui/HeroCTA';
import { HeroHeadline } from './ui/HeroHeadline';

interface SolarCanvasContainerProps {
  onProgressUpdate?: (progress: number, currentPlanet: string) => void;
}

const HERO_QUOTES = [
  { lines: ['THINK BIGGER', 'THAN CONVENTION'] },
  { lines: ['EVERYTHING STARTS', 'WITH AN IDEA'] },
  { lines: ['MOVE FAST &', 'BUILD WITH INTENT'] },
  { lines: ['MAKE IT', 'UNFORGETTABLE & BEAUTIFUL'] },
  { lines: ['DESIGN FOR', 'HUMAN CONNECTIONS'] },
  { lines: ['TURN AMBITIOUS', 'IDEAS INTO ACTION'] },
  { lines: ['CRAFT WITH', 'MASTERY & PURPOSE'] },
  { lines: ['BREAK PATTERNS &', 'ORDINARY RULES'] },
  { lines: ['GO BEYOND THE', 'EXPECTED HORIZONS'] },
  { lines: ['A PLACE WHERE', 'IDEAS ORBIT'] },
];

const START_FRAME = 14;
const TOTAL_FRAMES = 240;
const ACTIVE_FRAME_COUNT = TOTAL_FRAMES - START_FRAME;
const QUOTE_INTERVAL_MS = 4500;

export const SolarCanvasContainer: React.FC<SolarCanvasContainerProps> = ({
  onProgressUpdate,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  const [currentQuoteIdx, setCurrentQuoteIdx] = useState(0);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const currentFrameRef = useRef(START_FRAME);
  const holdTimerRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrollProgress(y >= 150 ? 1 : y / 150);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let isMounted = true;
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = new Array(TOTAL_FRAMES);

    const padZero = (num: number) => num.toString().padStart(3, '0');

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameName = `frame_${padZero(i)}_delay-0.042s.webp`;
      img.src = `/assets/space-animation/${frameName}`;

      img.onload = () => {
        if (!isMounted) return;
        loadedCount++;
        loadedImages[i] = img;
        if (loadedCount === TOTAL_FRAMES) {
          imagesRef.current = loadedImages;
        }
      };

      img.onerror = () => {
        if (!isMounted) return;
        loadedCount++;
        loadedImages[i] = img;
        if (loadedCount === TOTAL_FRAMES) {
          imagesRef.current = loadedImages;
        }
      };
    }

    return () => { isMounted = false; };
  }, []);

  const drawFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[frameIdx];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const srcX = img.naturalWidth * 0.05;
    const srcY = img.naturalHeight * 0.03;
    const srcW = img.naturalWidth * 0.83;
    const srcH = img.naturalHeight * 0.77;

    const cropRatio = srcW / srcH;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth: number, drawHeight: number, offsetX: number, offsetY: number;

    if (canvasRatio > cropRatio) {
      drawWidth = canvasWidth;
      drawHeight = drawWidth / cropRatio;
      offsetX = 0;
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      drawHeight = canvasHeight;
      drawWidth = drawHeight * cropRatio;
      offsetX = (canvasWidth - drawWidth) / 2;
      offsetY = (canvasHeight - drawHeight) / 2;
    }

    ctx.drawImage(img, srcX, srcY, srcW, srcH, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(Math.round(currentFrameRef.current));
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [drawFrame]);

  // Canvas animation loop
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();
    const fps = 24;
    const interval = 1000 / fps;

    const autoPlayLoop = (currentTime: number) => {
      const delta = currentTime - lastTime;

      if (delta >= interval) {
        lastTime = currentTime - (delta % interval);

        if (currentFrameRef.current >= TOTAL_FRAMES - 1) {
          holdTimerRef.current += 1;
          if (holdTimerRef.current >= 140) {
            holdTimerRef.current = 0;
            currentFrameRef.current = START_FRAME;
          }
        } else {
          currentFrameRef.current += 0.32;
        }

        const frameToDraw = Math.min(TOTAL_FRAMES - 1, Math.floor(currentFrameRef.current));
        drawFrame(frameToDraw);

        const framePercent = ((frameToDraw - START_FRAME) / ACTIVE_FRAME_COUNT) * 100;
        const quoteIdx = Math.min(
          HERO_QUOTES.length - 1,
          Math.floor((framePercent / 100) * HERO_QUOTES.length)
        );

        if (onProgressUpdate) {
          const quoteText = HERO_QUOTES[quoteIdx]?.lines.join(' ') || '';
          onProgressUpdate(framePercent / 100, quoteText);
        }
      }

      animId = requestAnimationFrame(autoPlayLoop);
    };

    animId = requestAnimationFrame(autoPlayLoop);
    return () => cancelAnimationFrame(animId);
  }, [drawFrame, onProgressUpdate]);

  // Timer-based quote rotation — stable, single interval
  useEffect(() => {
    if (prefersReduced) return;

    const id = setInterval(() => {
      setCurrentQuoteIdx((prev) => (prev + 1) % HERO_QUOTES.length);
    }, QUOTE_INTERVAL_MS);

    return () => clearInterval(id);
  }, [prefersReduced]);

  const currentQuote = HERO_QUOTES[currentQuoteIdx];

  return (
    <section
      id="solar-journey"
      className="w-full relative overflow-hidden"
      style={{ background: 'var(--hero-bg)', minHeight: '100svh' }}
    >
      <StarField count={80} />

      {/* Orbit rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="orbit-ring w-[600px] h-[600px] opacity-[0.06]" style={{ animationDuration: '60s' }} />
        <div className="orbit-ring w-[900px] h-[900px] opacity-[0.04]" style={{ animationDuration: '90s', animationDirection: 'reverse' }} />
        <div className="orbit-ring w-[1200px] h-[1200px] opacity-[0.03]" style={{ animationDuration: '120s' }} />
      </div>

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-[1]"
        style={{ opacity: 0.35 }}
      />

      {/* Overlays */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{ background: 'linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.45) 50%, rgba(10,10,10,0.7) 100%)' }}
      />
      <div
        className="absolute inset-0 z-[3] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(10,10,10,0.5) 0%, transparent 100%)' }}
      />

      {/* Nebula glow */}
      <div className="glow-orb w-[400px] h-[400px] left-[10%] top-[20%] z-[2]"
           style={{ background: 'var(--purple)', opacity: 0.06 }} />
      <div className="glow-orb w-[300px] h-[300px] right-[15%] bottom-[25%] z-[2]"
           style={{ background: 'var(--accent)', opacity: 0.05 }} />

      {/* Hero content */}
      <div
        className="relative z-[10] w-full min-h-[100svh] flex items-center justify-center"
        style={{ paddingInline: 'clamp(1.25rem, 5vw, 5rem)', paddingBottom: '80px' }}
      >
        <div className="flex flex-col items-center text-center" style={{ width: 'min(90vw, 1200px)' }}>

          {/* Headline — stable height container */}
          <div style={{ height: 'clamp(12rem, 18vw, 18rem)', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <HeroHeadline lines={currentQuote.lines} />
          </div>

          {/* Divider */}
          <div style={{ width: '72px', height: '1px', background: 'rgba(247,245,240,0.12)', margin: '0 auto' }} />

          {/* Description */}
          <p
            className="font-jakarta font-medium"
            style={{
              fontSize: 'clamp(1.0625rem, 1.35vw, 1.1875rem)',
              lineHeight: 1.5,
              textAlign: 'center',
              maxWidth: '760px',
              marginInline: 'auto',
              marginTop: 'clamp(1.625rem, 3.2vw, 2rem)',
              color: 'rgba(247,245,240,0.45)',
            }}
          >
            A creative digital studio building experiences that move ideas forward.
          </p>

          {/* CTA Buttons - same SpecularButton, different variant */}
          <div
            className="relative flex flex-col sm:flex-row items-center justify-center z-10"
            style={{ gap: 'clamp(0.75rem, 1.5vw, 1rem)', marginTop: 'clamp(1.75rem, 3.5vw, 2.125rem)' }}
          >
            <SpecularButton href="#work" variant="primary">EXPLORE WORK</SpecularButton>
            <SpecularButton href="#contact" variant="secondary">GET IN TOUCH</SpecularButton>

            {/* Scroll indicator - centered on gap between buttons */}
            <div
              className="absolute pointer-events-none flex flex-col items-center"
              style={{
                top: '100%',
                left: '50%',
                transform: 'translateX(-50%)',
                marginTop: '60px',
                opacity: 1 - scrollProgress,
                transition: 'opacity 0.15s ease-out',
              }}
            >
              <div
                style={{
                  width: '22px',
                  height: '34px',
                  border: '1.5px solid rgba(255,255,255,0.4)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'center',
                  paddingTop: '7px',
                }}
              >
                <div
                  style={{
                    width: '3px',
                    height: '7px',
                    borderRadius: '2px',
                    background: 'rgba(255,255,255,0.55)',
                    animation: 'scrollWheel 2s ease-in-out infinite',
                  }}
                />
              </div>
              <span
                className="font-space"
                style={{
                  fontSize: '0.5625rem',
                  fontWeight: 500,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase' as const,
                  color: 'rgba(255,255,255,0.4)',
                  marginTop: '10px',
                }}
              >
                SCROLL DOWN
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
