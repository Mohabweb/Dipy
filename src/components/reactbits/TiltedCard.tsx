import { PropsWithChildren, useRef, type MouseEvent } from 'react';
import './TiltedCard.css';

export function TiltedCard({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--rx', `${y * -7}deg`);
    el.style.setProperty('--ry', `${x * 7}deg`);
  };
  const reset = () => {
    ref.current?.style.setProperty('--rx', '0deg');
    ref.current?.style.setProperty('--ry', '0deg');
  };
  return <div ref={ref} className={`tilted-card ${className}`} onMouseMove={onMove} onMouseLeave={reset}>{children}</div>;
}
