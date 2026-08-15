import React from 'react';
import { PLANET_MILESTONES } from '../data/spaceJourneyData';

interface JourneyIndicatorProps {
  currentPlanetId: string;
  scrollProgress: number; // 0 to 1
  onSelectPlanet?: (framePercent: number) => void;
}

export const JourneyIndicator: React.FC<JourneyIndicatorProps> = ({
  currentPlanetId,
  scrollProgress,
}) => {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-3 pointer-events-auto">
      {/* Background track line */}
      <div className="absolute right-2.5 top-2 bottom-2 w-[1px] bg-gradient-to-b from-amber-500/40 via-cyan-500/40 to-indigo-500/40 -z-10" />

      {PLANET_MILESTONES.map((planet) => {
        const isActive = currentPlanetId === planet.id;
        return (
          <div
            key={planet.id}
            className="group flex items-center gap-3 cursor-pointer transition-all duration-300"
          >
            {/* Label preview on hover or active */}
            <span
              className={`text-[10px] font-mono tracking-widest transition-all duration-300 ${
                isActive
                  ? 'opacity-100 text-cyan-300 font-bold translate-x-0'
                  : 'opacity-0 group-hover:opacity-100 text-slate-400 translate-x-2'
              }`}
            >
              {planet.name}
            </span>

            {/* Node marker */}
            <div
              className={`relative rounded-full transition-all duration-300 flex items-center justify-center ${
                isActive
                  ? 'w-5 h-5 bg-cyan-400/20 border-2 border-cyan-400 shadow-lg shadow-cyan-400/50 scale-125'
                  : 'w-2.5 h-2.5 bg-slate-600 border border-slate-400 group-hover:border-cyan-400 group-hover:scale-110'
              }`}
            >
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-ping" />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
