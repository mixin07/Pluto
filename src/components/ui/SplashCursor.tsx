import { useRef, useEffect } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  colorIndex: number;
  alpha: number;
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const full = h.length === 3
    ? h.split('').map(c => c + c).join('')
    : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerpColor(
  cur: [number, number, number],
  tgt: [number, number, number],
  t: number,
): [number, number, number] {
  return [
    cur[0] + (tgt[0] - cur[0]) * t,
    cur[1] + (tgt[1] - cur[1]) * t,
    cur[2] + (tgt[2] - cur[2]) * t,
  ];
}

export function SplashCursor() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || typeof window === 'undefined') return;

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) return;

    const canvas = document.createElement('canvas');
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-hidden', 'true');
    mount.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      mount.removeChild(canvas);
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isInside = false;
    let isActive = true;
    let rafId = 0;
    let lastTime = performance.now();

    const particles: Particle[] = [];
    const MAX_PARTICLES = 60;
    const LERP = 0.12;

    // Theme colors: current (lerped) and targets (from CSS vars)
    let curAccent: [number, number, number] = [139, 92, 246];
    let curSecondary: [number, number, number] = [86, 150, 199];
    let curTertiary: [number, number, number] = [132, 94, 194];
    let tgtAccent = [...curAccent] as [number, number, number];
    let tgtSecondary = [...curSecondary] as [number, number, number];
    let tgtTertiary = [...curTertiary] as [number, number, number];

    const palette: [number, number, number][] = [curAccent, curSecondary, curTertiary];

    const readThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      const accent = styles.getPropertyValue('--accent').trim();
      const purple = styles.getPropertyValue('--purple').trim();
      const blue = styles.getPropertyValue('--blue').trim();
      if (accent) tgtAccent = hexToRgb(accent);
      if (purple) tgtSecondary = hexToRgb(purple);
      if (blue) tgtTertiary = hexToRgb(blue);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      isInside = true;

      const now = performance.now();
      lastTime = now;

      const speed = Math.sqrt(
        (targetX - currentX) ** 2 + (targetY - currentY) ** 2
      );
      const spawnCount = Math.min(Math.floor(speed / 12) + 1, 3);

      for (let i = 0; i < spawnCount; i++) {
        if (particles.length >= MAX_PARTICLES) {
          const oldest = particles.findIndex((p) => p.life <= 0);
          if (oldest !== -1) particles.splice(oldest, 1);
          else particles.shift();
        }

        const angle = Math.random() * Math.PI * 2;
        const spread = 0.3 + Math.random() * 0.8;
        const colorIndex = Math.floor(Math.random() * 3);

        particles.push({
          x: targetX + (Math.random() - 0.5) * 8,
          y: targetY + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * spread,
          vy: Math.sin(angle) * spread,
          life: 1,
          maxLife: 400 + Math.random() * 500,
          size: 2 + Math.random() * 3,
          colorIndex,
          alpha: 0.4 + Math.random() * 0.3,
        });
      }
    };

    const onMouseLeave = () => { isInside = false; };
    const onMouseEnter = () => { isInside = true; };

    const draw = (now: number) => {
      if (!isActive) return;

      const dtMs = Math.min(Math.max(now - lastTime, 1), 50);
      lastTime = now;
      const frameScale = dtMs / 16.667;

      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.clearRect(0, 0, w, h);

      // Lerp theme colors
      const colorLerp = Math.min(1, 0.04 * frameScale);
      curAccent = lerpColor(curAccent, tgtAccent, colorLerp);
      curSecondary = lerpColor(curSecondary, tgtSecondary, colorLerp);
      curTertiary = lerpColor(curTertiary, tgtTertiary, colorLerp);
      palette[0] = curAccent;
      palette[1] = curSecondary;
      palette[2] = curTertiary;

      const posLerp = 1 - Math.pow(1 - LERP, frameScale);
      currentX += (targetX - currentX) * posLerp;
      currentY += (targetY - currentY) * posLerp;

      if (isInside || particles.length > 0) {
        const glowRadius = 130;
        const [ar, ag, ab] = curAccent;
        const [sr, sg, sb] = curSecondary;
        const gradient = ctx.createRadialGradient(
          currentX, currentY, 0,
          currentX, currentY, glowRadius
        );
        gradient.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0.16)`);
        gradient.addColorStop(0.4, `rgba(${sr}, ${sg}, ${sb}, 0.08)`);
        gradient.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(currentX, currentY, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      const drag = Math.pow(0.97, frameScale);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dtMs / p.maxLife;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        p.x += p.vx * frameScale;
        p.y += p.vy * frameScale;
        p.vx *= drag;
        p.vy *= drag;

        const alpha = p.alpha * p.life * p.life;
        const size = p.size * (0.5 + p.life * 0.5);
        const [cr, cg, cb] = palette[p.colorIndex];

        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size * 3);
        glow.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${alpha * 0.6})`);
        glow.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size * 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${Math.min(255, cr + 60)}, ${Math.min(255, cg + 60)}, ${Math.min(255, cb + 60)}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    resize();
    lastTime = performance.now();
    readThemeColors();
    curAccent = [...tgtAccent];
    curSecondary = [...tgtSecondary];
    curTertiary = [...tgtTertiary];
    rafId = requestAnimationFrame(draw);

    const themeObserver = new MutationObserver(() => {
      readThemeColors();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const ro = new ResizeObserver(resize);
    ro.observe(document.documentElement);

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      isActive = false;
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      ro.disconnect();
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      particles.length = 0;
      if (canvas.parentNode === mount) mount.removeChild(canvas);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 40,
        pointerEvents: 'none',
      }}
    />
  );
}

export default SplashCursor;
