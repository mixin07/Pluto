import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';

interface SolarCanvasContainerProps {
  onProgressUpdate?: (progress: number, currentPlanet: string) => void;
}

const MILESTONES = [
  { name: 'SUN', text: 'EVERYTHING STARTS WITH AN IDEA', percent: 0 },
  { name: 'MERCURY', text: 'MOVE FAST', percent: 10 },
  { name: 'VENUS', text: 'MAKE IT BEAUTIFUL', percent: 20 },
  { name: 'EARTH', text: 'BUILD FOR PEOPLE', percent: 30 },
  { name: 'MARS', text: 'TURN IDEAS INTO ACTION', percent: 40 },
  { name: 'JUPITER', text: 'THINK BIGGER', percent: 50 },
  { name: 'SATURN', text: 'BUILD WITH PURPOSE', percent: 60 },
  { name: 'URANUS', text: 'BREAK THE PATTERN', percent: 70 },
  { name: 'NEPTUNE', text: 'GO BEYOND THE EXPECTED', percent: 80 },
  { name: 'DEEP SPACE', text: "THERE'S ALWAYS MORE TO EXPLORE", percent: 90 },
];

// Start frame directly at Sun (skipping initial black scene frames 0-14)
const START_FRAME = 14;
const TOTAL_FRAMES = 240;
const ACTIVE_FRAME_COUNT = TOTAL_FRAMES - START_FRAME;

export const SolarCanvasContainer: React.FC<SolarCanvasContainerProps> = ({
  onProgressUpdate,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [currentMilestoneIdx, setCurrentMilestoneIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const currentFrameRef = useRef(START_FRAME);
  const targetFrameRef = useRef(START_FRAME);
  const animFrameIdRef = useRef<number | null>(null);

  // Preload frames starting from Sun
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

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth: number;
    let drawHeight: number;
    let offsetX: number;
    let offsetY: number;

    // Scale slightly (1.08x) and shift right by 85px to push Gemini logo off-screen
    const scaleFactor = 1.08;
    
    if (canvasRatio > imgRatio) {
      drawWidth = canvasWidth * scaleFactor;
      drawHeight = drawWidth / imgRatio;
      offsetX = 85; // Shift right to push left-edge logo off-screen
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      drawHeight = canvasHeight * scaleFactor;
      drawWidth = drawHeight * imgRatio;
      offsetX = ((canvasWidth - drawWidth) / 2) + 85; // Shift right to push left-edge logo off-screen
      offsetY = (canvasHeight - drawHeight) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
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

  // Smooth Render Loop
  useEffect(() => {
    const renderLoop = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current += diff * 0.15;
        const frameToDraw = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(START_FRAME, Math.round(currentFrameRef.current))
        );
        drawFrame(frameToDraw);
      }
      animFrameIdRef.current = requestAnimationFrame(renderLoop);
    };

    animFrameIdRef.current = requestAnimationFrame(renderLoop);

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [drawFrame]);

  // Scroll Sync starting immediately at Sun (frame 14) with zero grid
  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const totalScrollableDistance = container.clientHeight - window.innerHeight;

      if (totalScrollableDistance <= 0) return;

      const currentScrollY = -rect.top;
      const progress = Math.min(
        1,
        Math.max(0, currentScrollY / totalScrollableDistance)
      );

      setScrollProgress(progress);

      // Target frame starting from Sun (START_FRAME) to 239
      const calculatedFrame = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(START_FRAME, Math.floor(START_FRAME + progress * (ACTIVE_FRAME_COUNT - 1)))
      );
      targetFrameRef.current = calculatedFrame;

      const currentPercent = progress * 100;
      let matchedIndex = 0;
      for (let i = MILESTONES.length - 1; i >= 0; i--) {
        if (currentPercent >= MILESTONES[i].percent - 5) {
          matchedIndex = i;
          break;
        }
      }
      setCurrentMilestoneIdx(matchedIndex);

      if (onProgressUpdate) {
        onProgressUpdate(progress, MILESTONES[matchedIndex].name);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [onProgressUpdate]);

  const activeMilestone = MILESTONES[currentMilestoneIdx];
  const isDusk = scrollProgress > 0.75;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[550vh] transition-colors duration-700"
      style={{
        backgroundColor: isDusk ? '#10143A' : '#E4E3DF'
      }}
      id="solar-journey"
    >
      {/* Sticky Canvas Viewport */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
        {/* Canvas Engine — Pure animation directly from Sun, mix-blend-multiply without grids */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80 pointer-events-none"
        />

        {/* HERO SECTION */}
        {scrollProgress < 0.08 && (
          <div className="relative z-20 max-w-6xl mx-auto px-6 text-center flex flex-col items-center justify-center pt-16">
            {/* Left Angled Parallax Mockup */}
            <div
              className="hidden lg:block absolute left-[-80px] top-1/4 w-72 rounded-2xl overflow-hidden border-2 border-[#1B1F3B] shadow-2xl transform -rotate-6 transition-transform duration-500 bg-white"
              style={{ transform: `translateY(${scrollProgress * -100}px) rotate(-6deg)` }}
            >
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop"
                alt="Digital Project Preview"
                className="w-full h-44 object-cover"
              />
            </div>

            {/* Right Angled Parallax Mockup */}
            <div
              className="hidden lg:block absolute right-[-80px] bottom-1/4 w-72 rounded-2xl overflow-hidden border-2 border-[#1B1F3B] shadow-2xl transform rotate-6 transition-transform duration-500 bg-white"
              style={{ transform: `translateY(${scrollProgress * 100}px) rotate(6deg)` }}
            >
              <img
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop"
                alt="UI System Preview"
                className="w-full h-44 object-cover"
              />
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold font-space tracking-tight text-[#1B1F3B] uppercase leading-[0.92] max-w-5xl">
              WE BUILD<br />
              DIGITAL WORLDS<br />
              BEYOND THE ORDINARY
            </h1>

            <p className="text-base sm:text-lg font-jakarta font-medium text-[#1B1F3B]/80 mt-8 max-w-xl text-center leading-relaxed">
              Websites, digital experiences and ideas —<br />
              built by a community that never plays it safe.
            </p>

            <a href="#contact" className="btn-pill-navy mt-10">
              <span>BOOK A CALL</span>
              <div className="icon-badge">
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </a>
          </div>
        )}

        {/* PLANETARY STORYTELLING OVERLAY */}
        {scrollProgress >= 0.08 && activeMilestone && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-20 pointer-events-none">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#A9D9D4] bg-[#1B1F3B] px-3.5 py-1 rounded-full mb-6">
              ORBIT STAGE // {activeMilestone.name}
            </span>

            <h2 className={`text-4xl sm:text-6xl md:text-8xl font-extrabold font-space tracking-tight uppercase leading-[0.95] max-w-4xl ${isDusk ? 'text-white' : 'text-[#1B1F3B]'}`}>
              {activeMilestone.text}
            </h2>
          </div>
        )}

        {/* Scroll Prompt */}
        {scrollProgress < 0.95 && (
          <div className="absolute bottom-8 flex items-center gap-2 text-xs font-space font-bold tracking-widest text-[#1B1F3B] uppercase pointer-events-none">
            <span>SCROLL TO EXPLORE ORBIT</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </div>
        )}
      </div>
    </div>
  );
};
