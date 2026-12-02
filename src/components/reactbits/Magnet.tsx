import { useRef, useState, type ReactNode } from 'react';
import { isLowEndDevice, prefersReducedMotion } from '../../utils/devicePerf';
import './Magnet.css';

interface MagnetProps {
  children: ReactNode;
  padding?: number;
  magnetStrength?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * React Bits Magnet (TS-CSS) with spring pull toward pointer.
 */
export function Magnet({
  children,
  padding = 48,
  magnetStrength = 3.5,
  disabled = false,
  className = ''
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const off = disabled || prefersReducedMotion() || isLowEndDevice();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (off || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;

    if (Math.abs(dx) < rect.width / 2 + padding && Math.abs(dy) < rect.height / 2 + padding) {
      setActive(true);
      setPos({ x: dx / magnetStrength, y: dy / magnetStrength });
    } else {
      setActive(false);
      setPos({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setActive(false);
    setPos({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      className={`rb-magnet-wrap ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="rb-magnet-inner"
        style={{
          transform: off ? undefined : `translate3d(${pos.x}px, ${pos.y}px, 0)`,
          transition: active
            ? 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)'
            : 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}
      >
        {children}
      </div>
    </div>
  );
}
