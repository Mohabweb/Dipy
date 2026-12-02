import { isLowEndDevice, prefersReducedMotion } from '../../utils/devicePerf';
import './BlurText.css';

interface BlurTextProps {
  text: string;
  className?: string;
  delayMs?: number;
  stepMs?: number;
}

/**
 * React Bits BlurText (TS-CSS) adapted for Dipy Burger.
 * Splits by words (never characters) to preserve Arabic RTL ligatures.
 */
export function BlurText({ text, className = '', delayMs = 0, stepMs = 70 }: BlurTextProps) {
  const words = text.split(' ');
  const instant = prefersReducedMotion() || isLowEndDevice();

  return (
    <span className={`rb-blur-text ${instant ? 'rb-blur-text--instant' : ''} ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span
            className="rb-blur-word"
            style={instant ? undefined : { animationDelay: `${delayMs + idx * stepMs}ms` }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}
