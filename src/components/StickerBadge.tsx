import { CircularText } from './reactbits/CircularText';
import './StickerBadge.css';

interface StickerSealProps {
  ringText: string;
  topLine: string;
  bottomLine: string;
  isRtl?: boolean;
  className?: string;
}

/**
 * Original scalloped SVG sticker seal with a rotating CircularText outer ring.
 */
export function StickerSeal({
  ringText,
  topLine,
  bottomLine,
  isRtl = false,
  className = ''
}: StickerSealProps) {
  // Generate 14-point scalloped starburst path in 140x140 viewBox
  const points = 14;
  const cx = 70;
  const cy = 70;
  const rOuter = 66;
  const rInner = 58;
  let d = '';
  for (let i = 0; i < points; i++) {
    const a1 = (i / points) * Math.PI * 2;
    const aMid = ((i + 0.5) / points) * Math.PI * 2;
    const x1 = cx + rInner * Math.cos(a1);
    const y1 = cy + rInner * Math.sin(a1);
    const xm = cx + rOuter * Math.cos(aMid);
    const ym = cy + rOuter * Math.sin(aMid);
    d += i === 0 ? `M ${x1.toFixed(1)} ${y1.toFixed(1)} ` : '';
    const a2 = ((i + 1) / points) * Math.PI * 2;
    const x2 = cx + rInner * Math.cos(a2);
    const y2 = cy + rInner * Math.sin(a2);
    d += `Q ${xm.toFixed(1)} ${ym.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} `;
  }
  d += 'Z';

  return (
    <div className={`sticker-seal ${className}`} aria-hidden="true">
      <svg viewBox="0 0 140 140" className="sticker-seal__shape">
        <path d={d} fill="#FFF1DC" stroke="#2A0507" strokeWidth="3.5" />
        <circle cx="70" cy="70" r="27" fill="#F47B20" stroke="#2A0507" strokeWidth="2.5" />
      </svg>
      <CircularText text={ringText} isRtl={isRtl} className="sticker-seal__ring" />
      <div className="sticker-seal__center">
        <div>{topLine}</div>
        <div>{bottomLine}</div>
      </div>
    </div>
  );
}

interface StickerPillProps {
  topLine: string;
  bottomLine: string;
  className?: string;
}

export function StickerPill({ topLine, bottomLine, className = '' }: StickerPillProps) {
  return (
    <div className={`sticker-pill ${className}`} aria-hidden="true">
      <span>{topLine}</span>
      <span>{bottomLine}</span>
    </div>
  );
}
