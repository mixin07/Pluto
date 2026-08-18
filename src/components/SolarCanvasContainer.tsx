import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';

interface SolarCanvasContainerProps {
  onProgressUpdate?: (progress: number, currentPlanet: string) => void;
}

const MILESTONES = [
  { name: 'SUN', text: 'EVERYTHING STARTS WITH AN IDEA', percent: 0 },
  { name: 'MERCURY', text: 'MOVE FAST & BUILD WITH INTENT', percent: 10 },
  { name: 'VENUS', text: 'MAKE IT UNFORGETTABLE & BEAUTIFUL', percent: 20 },
  { name: 'EARTH', text: 'DESIGN FOR HUMAN CONNECTIONS', percent: 30 },
  { name: 'MARS', text: 'TURN AMBITIOUS IDEAS INTO ACTION', percent: 40 },
  { name: 'JUPITER', text: 'THINK BIGGER THAN CONVENTION', percent: 50 },
  { name: 'SATURN', text: 'CRAFT WITH MASTERY & PURPOSE', percent: 60 },
  { name: 'URANUS', text: 'BREAK PATTERNS & ORDINARY RULES', percent: 70 },
  { name: 'NEPTUNE', text: 'GO BEYOND THE EXPECTED HORIZONS', percent: 80 },
  { name: 'PLUTO', text: 'WELCOME TO PLUTO\n↓\nA PLACE WHERE IDEAS ORBIT', percent: 90 },
];

const START_FRAME = 14;
const TOTAL_FRAMES = 240;
const ACTIVE_FRAME_COUNT = TOTAL_FRAMES - START_FRAME;

export const SolarCanvasContainer: React.FC<SolarCanvasContainerProps> = ({
  onProgressUpdate,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [currentMilestoneIdx, setCurrentMilestoneIdx] = useState(0);

  const currentFrameRef = useRef(START_FRAME);
  const holdTimerRef = useRef(0);

  // Preload frames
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
          setImagesLoaded(true);
        }
      };

      img.onerror = () => {
        if (!isMounted) return;
        loadedCount++;
        loadedImages[i] = img;
        if (loadedCount === TOTAL_FRAMES) {
          imagesRef.current = loadedImages;
          setImagesLoaded(true);
        }
      };
    }

    return () => {
      isMounted = false;
    };
  }, []);

  // Draw Frame onto Canvas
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

    // Exclude bottom-right corner watermark while keeping framing centered
    const srcX = img.naturalWidth * 0.05;
    const srcY = img.naturalHeight * 0.03;
    const srcW = img.naturalWidth * 0.83;
    const srcH = img.naturalHeight * 0.77;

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
      offsetY = (canvasHeight - drawHeight) / 2;
    }

    ctx.drawImage(img, srcX, srcY, srcW, srcH, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  // Canvas Resize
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

  // Automatic Video Playback Loop with Pause/Hold at final climax screen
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
          // Pause and hold on the final climax screen for 4 seconds (approx 95 frames)
          holdTimerRef.current += 1;
          if (holdTimerRef.current >= 95) {
            holdTimerRef.current = 0;
            currentFrameRef.current = START_FRAME;
          }
        } else {
          currentFrameRef.current += 0.8;
        }

        const frameToDraw = Math.min(TOTAL_FRAMES - 1, Math.floor(currentFrameRef.current));
        drawFrame(frameToDraw);

        const framePercent = ((frameToDraw - START_FRAME) / ACTIVE_FRAME_COUNT) * 100;
        let matchedIndex = 0;
        for (let i = MILESTONES.length - 1; i >= 0; i--) {
          if (framePercent >= MILESTONES[i].percent - 5) {
            matchedIndex = i;
            break;
          }
        }
        setCurrentMilestoneIdx(matchedIndex);

        if (onProgressUpdate) {
          onProgressUpdate(framePercent / 100, MILESTONES[matchedIndex].name);
        }
      }

      animId = requestAnimationFrame(autoPlayLoop);
    };

    animId = requestAnimationFrame(autoPlayLoop);

    return () => cancelAnimationFrame(animId);
  }, [drawFrame, onProgressUpdate]);

  const activeMilestone = MILESTONES[currentMilestoneIdx];
  const isSunStage = currentMilestoneIdx === 0;

  // Helper to split text into half-black and half-white high-contrast scheme (supports multi-line & arrows)
  const renderHalfAndHalfText = (fullText: string) => {
    if (fullText.includes('↓')) {
      const parts = fullText.split('\n↓\n');
      return (
        <div className="flex flex-col items-center gap-3">
          <span className="text-[#1B1F3B] block text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight uppercase">
            {parts[0]}
          </span>
          <div className="w-10 h-10 rounded-full bg-[#1B1F3B] text-white flex items-center justify-center shadow-lg my-1 animate-bounce">
            <ArrowDown className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="text-white drop-shadow-2xl block text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight uppercase">
            {parts[1]}
          </span>
        </div>
      );
    }

    const words = fullText.split(' ');
    const mid = Math.ceil(words.length / 2);
    const firstHalf = words.slice(0, mid).join(' ');
    const secondHalf = words.slice(mid).join(' ');

    return (
      <>
        <span className="text-[#1B1F3B]">{firstHalf}</span>{' '}
        <span className="text-white drop-shadow-xl">{secondHalf}</span>
      </>
    );
  };

  return (
    <section
      id="solar-journey"
      className="w-full relative h-screen flex flex-col justify-center items-center overflow-hidden bg-[#E4E3DF]"
    >
      {/* Canvas Video Engine Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80 pointer-events-none"
      />

      {/* HERO & PLANET VIDEO OVERLAY */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-6 text-center flex flex-col items-center justify-center py-16">
        
        {/* Dynamic Headline Content with Half-Black & Half-White Color Schema */}
        {isSunStage ? (
          <div className="flex flex-col items-center animate-fadeIn">
            {/* Opening Main Headline: Half Black / Half White */}
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold font-space tracking-tight uppercase leading-[0.92] max-w-5xl">
              <span className="text-[#1B1F3B]">WE TURN IDEAS</span><br />
              <span className="text-white drop-shadow-xl">INTO DIGITAL EXPERIENCES.</span>
            </h1>
          </div>
        ) : (
          <div key={activeMilestone?.name} className="flex flex-col items-center animate-fadeIn py-4">
            {/* Auto-playing Planet Story Caption Text */}
            <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold font-space tracking-tight uppercase leading-[0.93] max-w-5xl text-center">
              {activeMilestone?.text ? renderHalfAndHalfText(activeMilestone.text) : ''}
            </h2>
          </div>
        )}

        {/* Unified Dual WHITE Buttons across ALL Frames: EXPLORE PROJECTS & CONTACT US */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-14 z-30">
          <a href="#work" className="btn-pill-white">
            <span>EXPLORE PROJECTS</span>
            <div className="icon-badge">
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </div>
          </a>

          <a href="mailto:hello@pluto.community" className="btn-pill-white">
            <span>CONTACT US</span>
            <div className="icon-badge">
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </div>
          </a>
        </div>

      </div>

      {/* Scroll Down Prompt */}
      <div className="absolute bottom-6 flex items-center gap-2 text-xs font-space font-bold tracking-widest text-[#1B1F3B] uppercase pointer-events-none z-20">
        <span>SCROLL DOWN FOR CONTENT</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  );
};
