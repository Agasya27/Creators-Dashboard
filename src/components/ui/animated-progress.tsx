import React, { useState, useEffect, memo } from 'react';

interface AnimatedProgressProps {
  value: number;
  duration?: number;
  delay?: number;
  className?: string;
  barClassName?: string;
}

export const AnimatedProgress: React.FC<AnimatedProgressProps> = memo(({
  value,
  duration = 800,
  delay = 0,
  className = '',
  barClassName = 'bg-primary',
}) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setWidth(value);
    }, delay);

    return () => clearTimeout(timeout);
  }, [value, delay]);

  return (
    <div className={`h-2 bg-muted rounded-full overflow-hidden ${className}`}>
      <div
        className={`h-full rounded-full transition-all ease-out ${barClassName}`}
        style={{ 
          width: `${width}%`,
          transitionDuration: `${duration}ms`,
        }}
      />
    </div>
  );
});

AnimatedProgress.displayName = 'AnimatedProgress';

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = memo(({
  value,
  duration = 1000,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOutQuad = 1 - (1 - progress) * (1 - progress);
      setDisplayValue(easeOutQuad * value);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration]);

  const formatted = decimals > 0 
    ? displayValue.toFixed(decimals) 
    : Math.round(displayValue).toLocaleString();

  return (
    <span className={className}>
      {prefix}{formatted}{suffix}
    </span>
  );
});

AnimatedNumber.displayName = 'AnimatedNumber';
