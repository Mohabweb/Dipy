import { prefersReducedMotion } from '../../utils/devicePerf';
import './ShinyText.css';

interface ShinyTextProps {
  text: string;
  className?: string;
  disabled?: boolean;
}

/**
 * React Bits ShinyText (TS-CSS) restyled with Dipy cream & warm flame sheen.
 */
export function ShinyText({ text, className = '', disabled = false }: ShinyTextProps) {
  const isStatic = disabled || prefersReducedMotion();
  return (
    <span className={`rb-shiny-text ${isStatic ? 'rb-shiny-text--static' : ''} ${className}`}>
      {text}
    </span>
  );
}
