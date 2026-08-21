import React, { useEffect, useRef, useState, useCallback } from 'react';

interface MissionCrosshairProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

export const MissionCrosshair: React.FC<MissionCrosshairProps> = ({ sectionRef }) => {
  const [position, setPosition] = useState({ x: -200, y: -200 });
  const [visible, setVisible] = useState(false);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({ x: -200, y: -200 });
  const currentRef = useRef({ x: -200, y: -200 });
  const insideRef = useRef(false);

  const animate = useCallback(() => {
    const lerp = 0.15;
    currentRef.current.x += (targetRef.current.x - currentRef.current.x) * lerp;
    currentRef.current.y += (targetRef.current.y - currentRef.current.y) * lerp;
    setPosition({ x: currentRef.current.x, y: currentRef.current.y });
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onMouseMove = (e: MouseEvent) => {
      if (!insideRef.current) return;
      const rect = section.getBoundingClientRect();
      targetRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const onMouseEnter = () => {
      insideRef.current = true;
      setVisible(true);
    };

    const onMouseLeave = () => {
      insideRef.current = false;
      setVisible(false);
      targetRef.current = { x: -200, y: -200 };
    };

    section.addEventListener('mousemove', onMouseMove);
    section.addEventListener('mouseenter', onMouseEnter);
    section.addEventListener('mouseleave', onMouseLeave);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      section.removeEventListener('mousemove', onMouseMove);
      section.removeEventListener('mouseenter', onMouseEnter);
      section.removeEventListener('mouseleave', onMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [sectionRef, animate]);

  const lineStyle: React.CSSProperties = {
    position: 'absolute',
    pointerEvents: 'none',
    zIndex: 5,
    backgroundColor: 'var(--accent)',
    opacity: visible ? 0.8 : 0,
    transition: 'opacity 0.3s ease',
    boxShadow: '0 0 8px currentColor',
  };

  return (
    <>
      <div
        style={{
          ...lineStyle,
          left: position.x,
          top: 0,
          width: '2px',
          height: '100%',
          transform: 'translateX(-50%)',
        }}
      />
      <div
        style={{
          ...lineStyle,
          left: 0,
          top: position.y,
          width: '100%',
          height: '2px',
          transform: 'translateY(-50%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: position.x,
          top: position.y,
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: 'var(--accent)',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 6,
          opacity: visible ? 0.9 : 0,
          transition: 'opacity 0.3s ease',
          boxShadow: '0 0 10px var(--accent)',
        }}
      />
    </>
  );
};

export default MissionCrosshair;
