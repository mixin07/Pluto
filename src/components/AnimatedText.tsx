import React, { useEffect, useRef, useState } from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div';
  delayStep?: number;
  threshold?: number;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  as: Component = 'h2',
  delayStep = 65,
  threshold = 0.08,
}) => {
  const containerRef = useRef<HTMLHeadingElement | HTMLParagraphElement | HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [threshold]);

  const words = text.split(' ');

  return (
    <Component
      ref={containerRef as any}
      className={`inline-flex flex-wrap items-center justify-center gap-x-[0.24em] gap-y-[0.1em] ${className}`}
    >
      {words.map((word, index) => (
        <span
          key={index}
          className="inline-block transition-all duration-700 ease-out"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible
              ? 'translateY(0px) rotate(0deg) scale(1)'
              : 'translateY(48px) rotate(2deg) scale(0.9)',
            transitionDelay: isVisible ? `${index * delayStep}ms` : '0ms',
          }}
        >
          {word}
        </span>
      ))}
    </Component>
  );
};
