import React from 'react';

interface MarqueeProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
  pauseOnHover?: boolean;
}

export const Marquee: React.FC<MarqueeProps> = ({
  children,
  speed = 30,
  className = '',
  pauseOnHover = true,
}) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="flex gap-4"
        style={{
          animation: `marquee ${speed}s linear infinite`,
          width: 'max-content',
        }}
        onMouseEnter={(e) => {
          if (pauseOnHover) {
            (e.currentTarget as HTMLElement).style.animationPlayState = 'paused';
          }
        }}
        onMouseLeave={(e) => {
          if (pauseOnHover) {
            (e.currentTarget as HTMLElement).style.animationPlayState = 'running';
          }
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
};
