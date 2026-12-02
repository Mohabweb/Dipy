interface WaveDividerProps {
  topColor?: string;
  bottomColor?: string;
  stripeColor?: string;
  flip?: boolean;
}

/**
 * Retro-pop wavy SVG divider with a signature orange trim line.
 */
export function WaveDivider({
  topColor = 'transparent',
  bottomColor = 'var(--color-red)',
  stripeColor = 'var(--color-orange)',
  flip = false
}: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: '100%',
        lineHeight: 0,
        backgroundColor: topColor,
        transform: flip ? 'scaleY(-1)' : undefined,
        overflow: 'hidden'
      }}
    >
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        style={{ width: '100%', height: 'clamp(36px, 5vw, 68px)', display: 'block' }}
      >
        <path
          d="M0,44 C220,88 420,4 720,42 C1020,80 1240,12 1440,46 L1440,84 L0,84 Z"
          fill={bottomColor}
        />
        <path
          d="M0,44 C220,88 420,4 720,42 C1020,80 1240,12 1440,46"
          fill="none"
          stroke={stripeColor}
          strokeWidth="12"
        />
        <path
          d="M0,44 C220,88 420,4 720,42 C1020,80 1240,12 1440,46"
          fill="none"
          stroke="#2A0507"
          strokeWidth="3"
        />
      </svg>
    </div>
  );
}
