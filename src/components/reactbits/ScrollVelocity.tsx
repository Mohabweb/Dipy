import { useEffect, useRef, type ReactNode } from 'react';
import { isLowEndDevice, prefersReducedMotion } from '../../utils/devicePerf';
import './ScrollVelocity.css';

interface ScrollVelocityProps {
  children: ReactNode;
  baseVelocity?: number;
  isRtl?: boolean;
  className?: string;
}

/**
 * React Bits ScrollVelocity (TS-CSS) marquee ticker that accelerates smoothly
 * with scroll speed and mirrors direction in RTL.
 */
export function ScrollVelocity({
  children,
  baseVelocity = 52,
  isRtl = false,
  className = ''
}: ScrollVelocityProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const copy = copyRef.current;
    if (!track || !copy) return;

    if (prefersReducedMotion() || isLowEndDevice()) {
      track.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    let offset = 0;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let velocityBoost = 0;
    let rafId = 0;

    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      velocityBoost = Math.min(220, velocityBoost + dy * 1.4);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const copyWidth = copy.offsetWidth || 1;
      const speed = baseVelocity + velocityBoost;
      velocityBoost *= 0.92;

      const dir = isRtl ? 1 : -1;
      offset += dir * speed * dt;

      if (!isRtl && offset <= -copyWidth) offset += copyWidth;
      if (isRtl && offset >= copyWidth) offset -= copyWidth;

      track.style.transform = `translate3d(${offset}px, 0, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [baseVelocity, isRtl]);

  return (
    <div className={`rb-scroll-velocity ${className}`}>
      <div ref={trackRef} className="rb-scroll-velocity__track">
        <div ref={copyRef} className="rb-scroll-velocity__copy">
          {children}
        </div>
        <div className="rb-scroll-velocity__copy" aria-hidden="true">
          {children}
        </div>
        <div className="rb-scroll-velocity__copy" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
