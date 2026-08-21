import React from 'react';

const RINGS = [
  { r: 48, o: 0.12, sw: 0.6 },
  { r: 72, o: 0.18, sw: 0.7 },
  { r: 96, o: 0.24, sw: 0.8 },
  { r: 120, o: 0.16, sw: 0.6 },
  { r: 144, o: 0.10, sw: 0.5 },
];

const ORBIT_R = 96;

export const ConcentricRings: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
      style={{ width: '100%', height: '100%' }}
    >
      <svg
        viewBox="-180 -180 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <defs>
          <filter id="cr-cg" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
          </filter>
          <filter id="cr-dg" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b1" />
            <feMerge>
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {RINGS.map((ring, i) => (
          <circle
            key={i}
            cx={0}
            cy={0}
            r={ring.r}
            stroke="var(--ring-color)"
            strokeWidth={ring.sw}
            opacity={ring.o}
            style={{
              transformOrigin: '0 0',
              animation: `cr-breathe 8s ease-in-out ${i * -1.8}s infinite alternate`,
            }}
          />
        ))}

        <circle cx={0} cy={0} r={12} fill="var(--ring-color)" opacity={0.06} filter="url(#cr-cg)" />
        <circle cx={0} cy={0} r={3} fill="var(--ring-color)" opacity={0.45} filter="url(#cr-dg)" />
        <circle cx={0} cy={0} r={1.5} fill="var(--ring-color)" opacity={0.85} />

        <circle cx={0} cy={0} r={ORBIT_R} stroke="var(--ring-color)" strokeWidth={0.3} opacity={0.05} strokeDasharray="3 6" />

        <g
          style={{
            transformOrigin: '0 0',
            animation: 'cr-spin 30s linear infinite',
          }}
        >
          <g style={{ transform: `translate(${ORBIT_R}px, 0)` }}>
            <circle r={7} fill="var(--ring-color)" opacity={0.08} filter="url(#cr-dg)" />
            <circle r={2.5} fill="var(--ring-color)" opacity={0.65} />
            <circle r={1} fill="white" opacity={0.85} />
          </g>
        </g>
      </svg>

      <style>{`
        @keyframes cr-breathe {
          0% { transform: scale(0.97); }
          100% { transform: scale(1.03); }
        }
        @keyframes cr-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes cr-breathe { 0%,100% { transform: scale(1); } }
          @keyframes cr-spin { from,to { transform: rotate(0deg); } }
        }
      `}</style>
    </div>
  );
};
