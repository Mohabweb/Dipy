import { useId } from 'react';
import './CircularText.css';

interface CircularTextProps {
  text: string;
  isRtl?: boolean;
  className?: string;
}

/**
 * React Bits CircularText (TS-CSS) with RTL-safe SVG textPath wrapper for Arabic
 * so connected Arabic ligatures remain intact.
 */
export function CircularText({ text, isRtl = false, className = '' }: CircularTextProps) {
  const pathId = useId();
  const hasArabic = /[\u0600-\u06FF]/.test(text);

  if (isRtl || hasArabic) {
    return (
      <div className={`rb-circular-text ${className}`} aria-hidden="true">
        <svg viewBox="0 0 120 120" className="rb-circular-text__svg">
          <defs>
            <path
              id={pathId}
              d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
            />
          </defs>
          <text textAnchor="middle">
            <textPath href={`#${pathId}`} startOffset="50%">
              {text}
            </textPath>
          </text>
        </svg>
      </div>
    );
  }

  const chars = Array.from(text);
  const step = 360 / chars.length;

  return (
    <div className={`rb-circular-text ${className}`} aria-hidden="true">
      {chars.map((char, i) => (
        <span
          key={i}
          className="rb-circular-text__char"
          style={{ transform: `rotate(${i * step}deg)` }}
        >
          {char}
        </span>
      ))}
    </div>
  );
}
