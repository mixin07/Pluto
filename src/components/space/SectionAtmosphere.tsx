import React from 'react';

interface SectionAtmosphereProps {
  children?: React.ReactNode;
  glowColor?: string;
  glowPosition?: 'left' | 'right' | 'center';
  className?: string;
}

export const SectionAtmosphere: React.FC<SectionAtmosphereProps> = ({
  children,
  glowColor,
  glowPosition = 'center',
  className = '',
}) => {
  const posClass = glowPosition === 'left'
    ? 'left-[-20%] top-[20%]'
    : glowPosition === 'right'
    ? 'right-[-20%] top-[30%]'
    : 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2';

  return (
    <div className={`section-atmosphere ${className}`}>
      {glowColor && (
        <div
          className={`glow-orb w-[500px] h-[500px] ${posClass}`}
          style={{ background: glowColor, opacity: 0.15 }}
        />
      )}
      {children}
    </div>
  );
};
