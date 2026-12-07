import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ChevronsDown } from 'lucide-react';
import { StarField } from './space/StarField';
import { SpecularButton } from './ui/HeroCTA';

interface SolarCanvasContainerProps {
  onProgressUpdate?: (progress: number, currentPlanet: string) => void;
}

interface HeroQuote {
  lines: [string, string];
  isBrandReveal?: boolean;
}

const HERO_QUOTES: HeroQuote[] = [
  { lines: ['THINK BIGGER', 'THAN CONVENTION'] },
  { lines: ['EVERYTHING STARTS', 'WITH AN IDEA'] },
  { lines: ['MOVE FAST &', 'BUILD WITH INTENT'] },
  { lines: ['MAKE IT', 'UNFORGETTABLE & BEAUTIFUL'] },
  { lines: ['DESIGN FOR', 'HUMAN CONNECTIONS'] },
  { lines: ['TURN AMBITIOUS', 'IDEAS INTO ACTION'] },
  { lines: ['CRAFT WITH', 'MASTERY & PURPOSE'] },
  { lines: ['BREAK PATTERNS &', 'ORDINARY RULES'] },
  { lines: ['GO BEYOND THE', 'EXPECTED HORIZONS'] },
  { lines: ['PLUTO', 'MADE BEYOND ORDINARY'], isBrandReveal: true },
];

const START_FRAME = 14;
const TOTAL_FRAMES = 240;
const LAST_FRAME = TOTAL_FRAMES - 1;
const ACTIVE_FRAME_SPAN = LAST_FRAME - START_FRAME;
const LOAD_CONCURRENCY = 8;

type DecodedFrame = ImageBitmap | HTMLImageElement;

function getFrameUrl(index: number): string {
  return `/assets/space-animation/frame_${index.toString().padStart(3, '0')}_delay-0.042s.webp`;
}

function getSourceDimensions(src: DecodedFrame): { w: number; h: number } {
  if ('naturalWidth' in src) {
    return { w: src.naturalWidth, h: src.naturalHeight };
  }
  return { w: src.width, h: src.height };
}

function drawCroppedCover(
  ctx: CanvasRenderingContext2D,
  src: DecodedFrame,
  canvasWidth: number,
  canvasHeight: number,
  opacity: number,
) {
  const { w, h } = getSourceDimensions(src);
  if (w === 0 || h === 0 || canvasWidth === 0 || canvasHeight === 0) return;

  // Crop out bottom-right watermark corner cleanly
  const srcX = w * 0.05;
  const srcY = h * 0.03;
  const srcW = w * 0.83;
  const srcH = h * 0.77;

  const cropRatio = srcW / srcH;
  const canvasRatio = canvasWidth / canvasHeight;

  let drawWidth: number;
  let drawHeight: number;
  let offsetX: number;
  let offsetY: number;

  if (canvasRatio > cropRatio) {
    drawWidth = canvasWidth;
    drawHeight = drawWidth / cropRatio;
    offsetX = 0;
    offsetY = (canvasHeight - drawHeight) / 2;
  } else {
    drawHeight = canvasHeight;
    drawWidth = drawHeight * cropRatio;
    offsetX = (canvasWidth - drawWidth) / 2;
    offsetY = 0;
  }

  ctx.globalAlpha = opacity;
  ctx.drawImage(src, srcX, srcY, srcW, srcH, offsetX, offsetY, drawWidth, drawHeight);
}

async function fetchAndDecodeFrame(index: number, signal: AbortSignal): Promise<DecodedFrame | null> {
  const url = getFrameUrl(index);
  try {
    if (typeof createImageBitmap === 'function') {
      const res = await fetch(url, { signal });
      if (!res.ok) return null;
      const blob = await res.blob();
      if (signal.aborted) return null;
      return await createImageBitmap(blob);
    }
  } catch {
    if (signal.aborted) return null;
  }

  return new Promise<DecodedFrame | null>((resolve) => {
    if (signal.aborted) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    img.onload = async () => {
      if (signal.aborted) {
        resolve(null);
        return;
      }
      try {
        if (typeof img.decode === 'function') {
          await img.decode();
        }
      } catch {
        // Ignore decode errors if image already loaded
      }
      resolve(signal.aborted ? null : img);
    };
    img.onerror = () => resolve(null);
  });
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export const SolarCanvasContainer: React.FC<SolarCanvasContainerProps> = ({
  onProgressUpdate,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollPromptRef = useRef<HTMLDivElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const contentShiftRef = useRef<HTMLDivElement>(null);

  const quoteLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const quoteLine1Refs = useRef<(HTMLSpanElement | null)[]>([]);
  const quoteLine2Refs = useRef<(HTMLSpanElement | null)[]>([]);

  const framesRef = useRef<(DecodedFrame | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const contiguousLoadedRef = useRef<number>(START_FRAME - 1);

  const rawScrollRef = useRef(0);
  const smoothScrollRef = useRef(0);
  const renderedFrameRef = useRef(START_FRAME);
  const lastDrawnFrameRef = useRef(-1);
  const lastAppliedWordProgressRef = useRef(-1);
  const lastReportedQuoteRef = useRef(-1);
  const hasInitializedScrollRef = useRef(false);

  const [prefersReduced, setPrefersReduced] = useState(false);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const drawCrispFrame = useCallback((frameVal: number, force = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const maxAvailable = contiguousLoadedRef.current;
    if (maxAvailable < START_FRAME) return;

    const frameIdx = Math.max(START_FRAME, Math.min(maxAvailable, Math.round(frameVal)));
    if (!force && frameIdx === lastDrawnFrameRef.current) {
      return;
    }

    const src = framesRef.current[frameIdx];
    if (!src) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    if (canvasWidth === 0 || canvasHeight === 0) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    drawCroppedCover(ctx, src, canvasWidth, canvasHeight, 1);
    ctx.globalAlpha = 1;

    lastDrawnFrameRef.current = frameIdx;
  }, []);

  // Prioritized sequential frame loading + off-main-thread WebP decoding
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const frames = new Array<DecodedFrame | null>(TOTAL_FRAMES).fill(null);
    framesRef.current = frames;
    contiguousLoadedRef.current = START_FRAME - 1;
    lastDrawnFrameRef.current = -1;

    const advanceContiguousCursor = () => {
      let cursor = contiguousLoadedRef.current;
      while (cursor + 1 < TOTAL_FRAMES && frames[cursor + 1] !== null) {
        cursor++;
      }
      contiguousLoadedRef.current = cursor;
    };

    let nextIdx = START_FRAME + 1;

    const runWorker = async () => {
      while (!signal.aborted) {
        const idx = nextIdx++;
        if (idx >= TOTAL_FRAMES) break;
        const decoded = await fetchAndDecodeFrame(idx, signal);
        if (signal.aborted) {
          if (decoded && 'close' in decoded) decoded.close();
          break;
        }
        if (decoded) {
          frames[idx] = decoded;
          advanceContiguousCursor();
        }
      }
    };

    (async () => {
      // Load START_FRAME immediately so the Sun paints cleanly at the beginning of the site
      const first = await fetchAndDecodeFrame(START_FRAME, signal);
      if (signal.aborted) {
        if (first && 'close' in first) first.close();
        return;
      }
      if (first) {
        frames[START_FRAME] = first;
        contiguousLoadedRef.current = START_FRAME;
        drawCrispFrame(renderedFrameRef.current, true);
        setFirstFrameReady(true);
      }

      const workers = Array.from({ length: LOAD_CONCURRENCY }, () => runWorker());
      await Promise.all(workers);
    })();

    return () => {
      controller.abort();
      for (let i = 0; i < frames.length; i++) {
        const item = frames[i];
        if (item && 'close' in item) {
          item.close();
        }
        frames[i] = null;
      }
      contiguousLoadedRef.current = START_FRAME - 1;
    };
  }, [drawCrispFrame]);

  // Crisp HiDPI canvas sizing
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      drawCrispFrame(renderedFrameRef.current, true);
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [drawCrispFrame]);

  // Scroll tracking for the sticky hero runway
  useEffect(() => {
    const updateScrollTarget = () => {
      const section = sectionRef.current;
      const sticky = stickyRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const stickyHeight = sticky ? sticky.offsetHeight : window.innerHeight;
      const maxHeroScroll = Math.max(1, section.offsetHeight - stickyHeight);
      const progress = prefersReduced
        ? 0
        : Math.max(0, Math.min(1, -rect.top / maxHeroScroll));

      rawScrollRef.current = progress;

      if (!hasInitializedScrollRef.current) {
        hasInitializedScrollRef.current = true;
        smoothScrollRef.current = progress;
      }

      if (scrollPromptRef.current) {
        const promptOpacity = Math.max(0, 1 - window.scrollY / 140);
        scrollPromptRef.current.style.opacity = promptOpacity.toFixed(3);
      }

      if (skipBtnRef.current) {
        const skipOpacity = prefersReduced ? 0 : Math.max(0, Math.min(1, (0.94 - progress) / 0.08));
        skipBtnRef.current.style.opacity = skipOpacity.toFixed(3);
        skipBtnRef.current.style.pointerEvents = skipOpacity > 0.05 ? 'auto' : 'none';
      }
    };

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', updateScrollTarget, { passive: true });
    updateScrollTarget();

    return () => {
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', updateScrollTarget);
    };
  }, [prefersReduced]);

  // Unified 60/120fps scroll-only video + scroll-driven typography loop
  useEffect(() => {
    let animId = 0;
    let lastTime = performance.now();

    const applyWordTransforms = (progress: number, force = false) => {
      if (!force && Math.abs(progress - lastAppliedWordProgressRef.current) < 0.0001) {
        return;
      }
      lastAppliedWordProgressRef.current = progress;

      const totalQuotes = HERO_QUOTES.length;
      const u = progress * (totalQuotes - 1);

      for (let i = 0; i < totalQuotes; i++) {
        const layer = quoteLayerRefs.current[i];
        const line1 = quoteLine1Refs.current[i];
        const line2 = quoteLine2Refs.current[i];
        if (!layer || !line1 || !line2) continue;

        if (prefersReduced) {
          layer.style.opacity = i === 0 ? '1' : '0';
          layer.style.visibility = i === 0 ? 'visible' : 'hidden';
          layer.style.transform = 'translate3d(0, 0, 0)';
          line1.style.transform = 'translate3d(0, 0, 0)';
          line2.style.transform = 'translate3d(0, 0, 0)';
          continue;
        }

        // d = 0 when active, +1 upcoming below, -1 exited above
        const d = i - u;
        const absD = Math.abs(d);

        if (absD > 1.1) {
          if (layer.style.visibility !== 'hidden') {
            layer.style.opacity = '0';
            layer.style.visibility = 'hidden';
          }
          continue;
        }

        const fadeOut = smoothstep(0, 0.78, absD);
        const opacity = Math.max(0, 1 - fadeOut);
        const translateY = d * 48;
        const scale = 1 - absD * 0.035;
        const shearX = d * 28;

        layer.style.visibility = opacity > 0.004 ? 'visible' : 'hidden';
        layer.style.opacity = opacity.toFixed(4);
        layer.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        line1.style.transform = `translate3d(${shearX.toFixed(2)}px, 0, 0)`;
        line2.style.transform = `translate3d(${(-shearX).toFixed(2)}px, 0, 0)`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (prefersReduced) {
        smoothScrollRef.current = 0;
        renderedFrameRef.current = START_FRAME;
        drawCrispFrame(START_FRAME);
        applyWordTransforms(0, true);
        return;
      }

      // Gentle, slow cinematic scroll damping so movement feels deliberate and silky
      const scrollEase = 1 - Math.exp(-6 * dt);
      smoothScrollRef.current += (rawScrollRef.current - smoothScrollRef.current) * scrollEase;
      if (Math.abs(rawScrollRef.current - smoothScrollRef.current) < 0.00015) {
        smoothScrollRef.current = rawScrollRef.current;
      }

      const p = smoothScrollRef.current;

      // Strictly scroll-driven target frame across 0..1 of the hero scroll runway
      const scrollTargetFrame = START_FRAME + p * ACTIVE_FRAME_SPAN;

      // Strictly clamp to sequentially decoded frames so frames never jump out of order
      const maxReady = Math.max(START_FRAME, contiguousLoadedRef.current);
      const safeTarget = Math.min(scrollTargetFrame, maxReady);

      const frameEase = 1 - Math.exp(-9 * dt);
      renderedFrameRef.current += (safeTarget - renderedFrameRef.current) * frameEase;
      if (Math.abs(safeTarget - renderedFrameRef.current) < 0.02) {
        renderedFrameRef.current = safeTarget;
      }

      drawCrispFrame(renderedFrameRef.current);

      // Subtle scroll lift on hero supporting elements
      if (contentShiftRef.current) {
        const shiftY = -p * 18;
        contentShiftRef.current.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0)`;
      }

      // Scroll-driven quote motion
      applyWordTransforms(p);

      // Throttled callback only when active quote milestone changes
      if (onProgressUpdate) {
        const quoteIdx = Math.min(
          HERO_QUOTES.length - 1,
          Math.max(0, Math.round(p * (HERO_QUOTES.length - 1)))
        );
        if (quoteIdx !== lastReportedQuoteRef.current) {
          lastReportedQuoteRef.current = quoteIdx;
          onProgressUpdate(p, HERO_QUOTES[quoteIdx].lines.join(' '));
        }
      }

      animId = requestAnimationFrame(tick);
    };

    applyWordTransforms(smoothScrollRef.current, true);
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [drawCrispFrame, onProgressUpdate, prefersReduced]);

  const handleSkipToPluto = useCallback(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section) return;

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const stickyHeight = sticky ? sticky.offsetHeight : window.innerHeight;
    const maxHeroScroll = Math.max(0, section.offsetHeight - stickyHeight);
    const targetY = prefersReduced ? sectionTop + section.offsetHeight : sectionTop + maxHeroScroll;

    window.scrollTo({
      top: targetY,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="solar-journey"
      className="w-full relative"
      style={{
        background: 'var(--hero-bg)',
        height: prefersReduced ? '100svh' : '520svh',
      }}
    >
      <div ref={stickyRef} className="sticky top-0 w-full h-[100svh] overflow-hidden">
        <StarField count={80} />

        {/* Orbit rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <div className="orbit-ring w-[600px] h-[600px] opacity-[0.06]" style={{ animationDuration: '60s' }} />
          <div className="orbit-ring w-[900px] h-[900px] opacity-[0.04]" style={{ animationDuration: '90s', animationDirection: 'reverse' }} />
          <div className="orbit-ring w-[1200px] h-[1200px] opacity-[0.03]" style={{ animationDuration: '120s' }} />
        </div>

        {/* Canvas — crisp 1:1 native DPR single-frame rendering */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block pointer-events-none z-[1] transition-opacity duration-300"
          style={{ opacity: firstFrameReady ? 0.52 : 0 }}
        />

        {/* Overlays */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{ background: 'linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.45) 50%, rgba(10,10,10,0.72) 100%)' }}
        />
        <div
          className="absolute inset-0 z-[3] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(10,10,10,0.5) 0%, transparent 100%)' }}
        />

        {/* Nebula glow */}
        <div
          className="glow-orb w-[400px] h-[400px] left-[10%] top-[20%] z-[2]"
          style={{ background: 'var(--purple)', opacity: 0.06 }}
        />
        <div
          className="glow-orb w-[300px] h-[300px] right-[15%] bottom-[25%] z-[2]"
          style={{ background: 'var(--accent)', opacity: 0.05 }}
        />

        {/* Hero content */}
        <div
          className="relative z-[10] w-full h-full flex items-center justify-center"
          style={{ paddingInline: 'clamp(1.25rem, 5vw, 5rem)', paddingBottom: '72px' }}
        >
          <div
            ref={contentShiftRef}
            className="flex flex-col items-center text-center will-change-transform"
            style={{ width: 'min(92vw, 1200px)' }}
          >
            {/* Scroll-driven Kinetic Headline Stage */}
            <div
              className="relative w-full flex items-center justify-center overflow-visible"
              style={{ height: 'clamp(10rem, 16vw, 15rem)' }}
            >
              {HERO_QUOTES.map((quote, idx) => (
                <div
                  key={idx}
                  ref={(el) => { quoteLayerRefs.current[idx] = el; }}
                  aria-hidden={idx !== 0}
                  className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none will-change-transform"
                  style={{
                    opacity: idx === 0 ? 1 : 0,
                    visibility: idx === 0 ? 'visible' : 'hidden',
                  }}
                >
                  <div
                    role={idx === 0 ? 'heading' : undefined}
                    aria-level={idx === 0 ? 1 : undefined}
                    className="font-space font-extrabold uppercase text-center"
                    style={{
                      color: '#F7F5F0',
                      fontSize: 'clamp(1.65rem, 4.35vw, 4.75rem)',
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                      lineHeight: 0.96,
                      textShadow: '0 8px 32px rgba(0, 0, 0, 0.38)',
                    }}
                  >
                    <span
                      ref={(el) => { quoteLine1Refs.current[idx] = el; }}
                      className="block will-change-transform"
                      style={
                        quote.isBrandReveal
                          ? {
                              fontSize: 'clamp(3.25rem, 8.5vw, 8.25rem)',
                              fontWeight: 800,
                              letterSpacing: '-0.045em',
                              lineHeight: 0.9,
                              color: '#FFFFFF',
                              textShadow: '0 0 42px rgba(247, 245, 240, 0.22), 0 12px 36px rgba(0, 0, 0, 0.55)',
                            }
                          : undefined
                      }
                    >
                      {quote.lines[0]}
                    </span>
                    <span
                      ref={(el) => { quoteLine2Refs.current[idx] = el; }}
                      className="block will-change-transform"
                      style={
                        quote.isBrandReveal
                          ? {
                              fontSize: 'clamp(1.25rem, 2.75vw, 2.65rem)',
                              fontWeight: 800,
                              letterSpacing: '0.1em',
                              lineHeight: 1.15,
                              marginTop: 'clamp(0.6rem, 1.3vw, 0.95rem)',
                              color: 'rgba(247, 245, 240, 0.96)',
                              textShadow: '0 6px 24px rgba(0, 0, 0, 0.5)',
                            }
                          : undefined
                      }
                    >
                      {quote.lines[1]}
                    </span>
                  </div>
                </div>
              ))}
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
                marginTop: 'clamp(1.5rem, 3vw, 1.875rem)',
                color: 'rgba(247,245,240,0.5)',
              }}
            >
              A creative digital studio building experiences that move ideas forward.
            </p>

            {/* CTA Buttons */}
            <div
              className="relative flex flex-col sm:flex-row items-center justify-center z-10"
              style={{ gap: 'clamp(0.75rem, 1.5vw, 1rem)', marginTop: 'clamp(1.625rem, 3.2vw, 2rem)' }}
            >
              <SpecularButton href="#work" variant="primary">EXPLORE WORK</SpecularButton>
              <SpecularButton href="#contact" variant="secondary">GET IN TOUCH</SpecularButton>

              {/* Scroll indicator */}
              <div
                ref={scrollPromptRef}
                className="absolute pointer-events-none flex flex-col items-center"
                style={{
                  top: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  marginTop: '54px',
                  opacity: 1,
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

        {/* Skip button to jump straight to the Pluto reveal and start exploring */}
        {!prefersReduced && (
          <button
            ref={skipBtnRef}
            type="button"
            onClick={handleSkipToPluto}
            aria-label="Skip intro animation to Pluto reveal"
            className="absolute z-20 inline-flex items-center gap-2 rounded-full cursor-pointer select-none transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
            style={{
              bottom: 'clamp(1.25rem, 3.2vw, 2.25rem)',
              right: 'clamp(1.25rem, 4vw, 3rem)',
              padding: '0.625rem 1.125rem',
              background: 'rgba(255, 255, 255, 0.06)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              color: 'rgba(247, 245, 240, 0.85)',
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.28)',
            }}
          >
            <span>SKIP TO PLUTO</span>
            <ChevronsDown className="w-3.5 h-3.5 opacity-80" />
          </button>
        )}
      </div>
    </section>
  );
};
