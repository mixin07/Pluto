import React, { useRef, useCallback, useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface SpecularButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export const SpecularButton: React.FC<SpecularButtonProps> = ({
  href,
  children,
  variant = 'primary',
  className = '',
}) => {
  const wrapRef = useRef<HTMLAnchorElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const specularRef = useRef<HTMLSpanElement>(null);
  const animRef = useRef<number>();
  const [hovered, setHovered] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (prefersReduced) return;
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    if (animRef.current) cancelAnimationFrame(animRef.current);
    animRef.current = requestAnimationFrame(() => {
      if (specularRef.current) {
        specularRef.current.style.background = 'radial-gradient(ellipse 55% 65% at ' + x + '% ' + y + '%, rgba(255,255,255,0.16) 0%, transparent 65%)';
      }
    });
  }, [prefersReduced]);

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    if (animRef.current) cancelAnimationFrame(animRef.current);
  }, []);

  const handleMouseEnter = useCallback(() => { setHovered(true); }, []);

  const isPrimary = variant === 'primary';
  const show = hovered && !prefersReduced;

  const glowOpacity = show ? 1 : 0;
  const borderAlpha = show ? '0.22' : '0.12';
  const gradOpacity = show ? 1 : 0;
  const specOpacity = show ? 1 : 0;

  const glowShadow = isPrimary
    ? '0 8px 30px rgba(91,55,180,0.2), inset 0 1px 0 rgba(255,255,255,0.06)'
    : '0 6px 24px rgba(91,55,180,0.1), inset 0 1px 0 rgba(255,255,255,0.04)';
  const restShadow = '0 2px 8px rgba(0,0,0,0.12)';
  const btnShadow = show ? glowShadow : restShadow;

  const gradBg = isPrimary
    ? 'linear-gradient(110deg, #6336D9 0%, #8A45D8 45%, #D85B58 100%)'
    : 'linear-gradient(110deg, rgba(99,54,217,0.75) 0%, rgba(138,69,216,0.70) 45%, rgba(216,91,88,0.65) 100%)';

  const btnTransform = show ? 'translateY(-2px) scale(1.015)' : 'translateY(0) scale(1)';
  const arrowTransform = show ? 'translate(2px, -2px)' : 'translate(0,0)';

  return (
    <a
      ref={wrapRef}
      href={href}
      className={'relative inline-flex items-center justify-center cursor-pointer select-none ' + className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        textDecoration: 'none',
        transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1)',
        transform: btnTransform,
      }}
    >
      <span
        className="absolute pointer-events-none"
        style={{
          inset: '-10px',
          borderRadius: '22px',
          background: 'radial-gradient(circle, rgba(91,55,180,0.2) 0%, rgba(177,72,75,0.08) 50%, transparent 70%)',
          filter: 'blur(14px)',
          opacity: glowOpacity,
          transition: 'opacity 0.45s cubic-bezier(0.22,1,0.36,1)',
        }}
      />

      <span
        ref={innerRef}
        className="relative z-10 inline-flex items-center rounded-[13px] overflow-hidden"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 600,
          fontSize: '0.8125rem',
          letterSpacing: '0.02em',
          textTransform: 'uppercase' as const,
          height: '48px',
          padding: '0 26px',
          gap: '10px',
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          color: '#F7F5F0',
          border: '1px solid rgba(255,255,255,' + borderAlpha + ')',
          boxShadow: btnShadow,
          transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        <span
          className="absolute inset-0 pointer-events-none"
          style={{
            borderRadius: '13px',
            background: gradBg,
            opacity: gradOpacity,
            transition: 'opacity 0.4s cubic-bezier(0.22,1,0.36,1)',
          }}
        />

        <span
          ref={specularRef}
          className="absolute inset-0 pointer-events-none"
          style={{
            borderRadius: '13px',
            opacity: specOpacity,
            transition: 'opacity 0.35s ease',
          }}
        />

        <span className="relative z-10">{children}</span>

        <ArrowUpRight
          className="relative z-10"
          style={{
            width: '15px',
            height: '15px',
            strokeWidth: 2,
            transition: 'transform 0.35s ease',
            transform: arrowTransform,
          }}
        />
      </span>
    </a>
  );
};
