import React, { useRef, useEffect, useCallback, useState } from 'react';

interface ElectricBorderProps {
  children: React.ReactNode;
  color?: string;
  speed?: number;
  chaos?: number;
  borderRadius?: number;
  intensity?: 'normal' | 'prominent';
  className?: string;
  style?: React.CSSProperties;
}

export const ElectricBorder: React.FC<ElectricBorderProps> = ({
  children,
  color = '#5AA9E6',
  speed = 0.3,
  chaos = 0.05,
  borderRadius = 16,
  intensity = 'normal',
  className,
  style,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>(0);
  const timeRef = useRef(0);
  const lastFrameTimeRef = useRef(0);
  const [isHovered, setIsHovered] = useState(false);

  const random = useCallback((x: number): number => {
    return ((Math.sin(x * 12.9898) * 43758.5453) % 1 + 1) % 1 - 0.5;
  }, []);

  const noise2D = useCallback(
    (x: number, y: number): number => {
      const i = Math.floor(x);
      const j = Math.floor(y);
      const fx = x - i;
      const fy = y - j;
      const a = random(i + j * 57);
      const b = random(i + 1 + j * 57);
      const c = random(i + (j + 1) * 57);
      const d = random(i + 1 + (j + 1) * 57);
      const ux = fx * fx * (3.0 - 2.0 * fx);
      const uy = fy * fy * (3.0 - 2.0 * fy);
      return a * (1 - ux) * (1 - uy) + b * ux * (1 - uy) + c * (1 - ux) * uy + d * ux * uy;
    },
    [random]
  );

  const octavedNoise = useCallback(
    (x: number, octaves: number, lacunarity: number, gain: number,
     baseAmplitude: number, baseFrequency: number, time: number,
     seed: number, baseFlatness: number): number => {
      let y = 0;
      let amplitude = baseAmplitude;
      let frequency = baseFrequency;
      for (let i = 0; i < octaves; i++) {
        let octaveAmplitude = amplitude;
        if (i === 0) octaveAmplitude *= baseFlatness;
        y += octaveAmplitude * noise2D(frequency * x + seed * 100, time * frequency * 0.3);
        frequency *= lacunarity;
        amplitude *= gain;
      }
      return y;
    },
    [noise2D]
  );

  const getCornerPoint = useCallback(
    (centerX: number, centerY: number, radius: number,
     startAngle: number, arcLength: number, progress: number) => {
      const angle = startAngle + progress * arcLength;
      return { x: centerX + radius * Math.cos(angle), y: centerY + radius * Math.sin(angle) };
    },
    []
  );

  const getRoundedRectPoint = useCallback(
    (t: number, left: number, top: number, width: number, height: number, radius: number) => {
      const straightWidth = width - 2 * radius;
      const straightHeight = height - 2 * radius;
      const cornerArc = (Math.PI * radius) / 2;
      const totalPerimeter = 2 * straightWidth + 2 * straightHeight + 4 * cornerArc;
      const distance = t * totalPerimeter;
      let accumulated = 0;

      if (distance <= accumulated + straightWidth) {
        const p = (distance - accumulated) / straightWidth;
        return { x: left + radius + p * straightWidth, y: top };
      }
      accumulated += straightWidth;
      if (distance <= accumulated + cornerArc) {
        const p = (distance - accumulated) / cornerArc;
        return getCornerPoint(left + width - radius, top + radius, radius, -Math.PI / 2, Math.PI / 2, p);
      }
      accumulated += cornerArc;
      if (distance <= accumulated + straightHeight) {
        const p = (distance - accumulated) / straightHeight;
        return { x: left + width, y: top + radius + p * straightHeight };
      }
      accumulated += straightHeight;
      if (distance <= accumulated + cornerArc) {
        const p = (distance - accumulated) / cornerArc;
        return getCornerPoint(left + width - radius, top + height - radius, radius, 0, Math.PI / 2, p);
      }
      accumulated += cornerArc;
      if (distance <= accumulated + straightWidth) {
        const p = (distance - accumulated) / straightWidth;
        return { x: left + width - radius - p * straightWidth, y: top + height };
      }
      accumulated += straightWidth;
      if (distance <= accumulated + cornerArc) {
        const p = (distance - accumulated) / cornerArc;
        return getCornerPoint(left + radius, top + height - radius, radius, Math.PI / 2, Math.PI / 2, p);
      }
      accumulated += cornerArc;
      if (distance <= accumulated + straightHeight) {
        const p = (distance - accumulated) / straightHeight;
        return { x: left, y: top + height - radius - p * straightHeight };
      }
      accumulated += straightHeight;
      const p = (distance - accumulated) / cornerArc;
      return getCornerPoint(left + radius, top + radius, radius, Math.PI, Math.PI / 2, p);
    },
    [getCornerPoint]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const borderOffset = 15;
    const displacement = 5;
    const octaves = 8;
    const lacunarity = 1.6;
    const gain = 0.7;
    const amplitude = chaos;
    const frequency = 10;
    const baseFlatness = 0;

    const prom = intensity === 'prominent' ? 1.35 : 1;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const w = rect.width + borderOffset * 2;
      const h = rect.height + borderOffset * 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { width: w, height: h };
    };

    let dims = updateSize();

    const buildPath = (
      left: number, top: number, bw: number, bh: number, r: number, timeVal: number
    ) => {
      const perim = 2 * (bw + bh) + 2 * Math.PI * r;
      const samples = Math.floor(perim / 2);
      const pts: { x: number; y: number }[] = [];
      for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const pt = getRoundedRectPoint(t, left, top, bw, bh, r);
        const xn = octavedNoise(t * 8, octaves, lacunarity, gain, amplitude, frequency, timeVal, 0, baseFlatness);
        const yn = octavedNoise(t * 8, octaves, lacunarity, gain, amplitude, frequency, timeVal, 1, baseFlatness);
        pts.push({ x: pt.x + xn * displacement, y: pt.y + yn * displacement });
      }
      return pts;
    };

    const strokePath = (pts: { x: number; y: number }[]) => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
    };

    const cr = parseInt(color.slice(1, 3), 16);
    const cg = parseInt(color.slice(3, 5), 16);
    const cb = parseInt(color.slice(5, 7), 16);

    const draw = (now: number) => {
      if (!canvas || !ctx) return;
      const dt = (now - lastFrameTimeRef.current) / 1000;
      timeRef.current += dt * speed;
      lastFrameTimeRef.current = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const left = borderOffset;
      const top = borderOffset;
      const bw = dims.width - 2 * borderOffset;
      const bh = dims.height - 2 * borderOffset;
      const maxR = Math.min(bw, bh) / 2;
      const rad = Math.min(borderRadius, maxR);
      const pts = buildPath(left, top, bw, bh, rad, timeRef.current);

      const hi = isHovered ? 1.4 : 1;

      // Layer 1: Soft outer glow
      ctx.save();
      strokePath(pts);
      ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${0.15 * hi * prom})`;
      ctx.lineWidth = 6;
      ctx.filter = 'blur(4px)';
      ctx.stroke();
      ctx.restore();

      // Layer 2: Mid glow
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      strokePath(pts);
      ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${0.4 * hi * prom})`;
      ctx.lineWidth = 1.5;
      ctx.filter = 'blur(1.5px)';
      ctx.stroke();
      ctx.restore();

      // Layer 3: Core electric line (thin and crisp)
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      strokePath(pts);
      ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${0.7 * hi * prom})`;
      ctx.lineWidth = 1;
      ctx.filter = 'none';
      ctx.stroke();
      ctx.restore();

      // Layer 4: Bright inner highlight (blue-white, very thin)
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      strokePath(pts);
      ctx.strokeStyle = `rgba(210, 235, 255, ${0.2 * hi * prom})`;
      ctx.lineWidth = 0.4;
      ctx.filter = 'none';
      ctx.stroke();
      ctx.restore();

      // Layer 5: Moving energy spots
      const spotCount = intensity === 'prominent' ? 4 : 3;
      for (let s = 0; s < spotCount; s++) {
        const spotT = ((timeRef.current * 0.1 + s / spotCount) % 1);
        const spotIdx = Math.floor(spotT * (pts.length - 1));
        const spot = pts[spotIdx];
        if (!spot) continue;

        const spotSize = intensity === 'prominent' ? 10 : 7;
        const grad = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, spotSize);
        grad.addColorStop(0, `rgba(220, 240, 255, ${0.45 * hi * prom})`);
        grad.addColorStop(0.4, `rgba(${cr}, ${cg}, ${cb}, ${0.2 * hi * prom})`);
        grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(spot.x, spot.y, spotSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(() => { dims = updateSize(); });
    ro.observe(container);
    animationRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationRef.current);
      ro.disconnect();
    };
  }, [color, speed, chaos, borderRadius, isHovered, intensity, octavedNoise, getRoundedRectPoint, getCornerPoint]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: 'relative', overflow: 'visible', isolation: 'isolate', ...style }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius,
          pointerEvents: 'none',
          zIndex: -1,
          transform: 'scale(1.02)',
          filter: 'blur(12px)',
          opacity: isHovered ? 0.18 : 0.08,
          background: `linear-gradient(135deg, ${color}, transparent 50%, ${color})`,
          transition: 'opacity 0.6s ease',
        }}
      />
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
};
