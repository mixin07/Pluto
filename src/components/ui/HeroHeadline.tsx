import React from 'react';
import { WarpText } from './WarpText';

interface HeroHeadlineProps {
  lines: string[];
  className?: string;
  style?: React.CSSProperties;
}

export const HeroHeadline: React.FC<HeroHeadlineProps> = ({
  lines,
  className = '',
  style,
}) => {
  const safeLines = lines && lines.length > 0 ? lines : ['PLUTO DIGITAL'];
  const text = safeLines.join('\n');

  return (
    <div
      className={className}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      <WarpText
        text={text}
        color="#F7F5F0"
        fontSize="clamp(4rem, 5.5vw, 5.5rem)"
        fontWeight={800}
        fontFamily="'Space Grotesk', sans-serif"
        letterSpacing="-0.03em"
        lineHeight={0.95}
        warpStrength={0.06}
        warpScale={1.7}
        speed={0.4}
        pointerInfluence={0.42}
        pointerStrength={0.38}
        refraction={0.015}
        ripple={true}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};
