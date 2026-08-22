import { useInView } from '../hooks/useInView';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function FadeIn({ children, className = '', delay = 0 }: Props) {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      className={`fade-in ${isInView ? 'is-visible' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
