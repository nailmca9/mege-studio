import { useReveal } from '@/hooks/useReveal';
import type { ReactNode, ElementType } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
  y?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
  y = 28,
}: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <Tag
      ref={ref}
      className={`animate-on-scroll ${isVisible ? 'is-visible' : ''} ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        ...(isVisible ? {} : { transform: `translateY(${y}px)` }),
      }}
    >
      {children}
    </Tag>
  );
}
