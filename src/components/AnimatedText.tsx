import React, { useEffect, useRef, useState } from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div' | 'span';
  delayStep?: number;
  threshold?: number;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  as: Component = 'h2',
  delayStep = 45,
  threshold = 0.1,
  style,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  const words = text.split(' ');

  return (
    <Component
      ref={containerRef as React.Ref<any>}
      className={`${className}`}
      style={style}
    >
      {words.map((word, index) => (
        <span
          key={index}
          className="inline-block"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible
              ? 'translateY(0px) rotate(0deg)'
              : 'translateY(20px) rotate(0.5deg)',
            transition: `opacity 0.6s var(--ease-out-expo), transform 0.6s var(--ease-out-expo)`,
            transitionDelay: isVisible ? `${index * delayStep}ms` : '0ms',
            willChange: 'opacity, transform',
          }}
        >
          {word}
          {index < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </Component>
  );
};
