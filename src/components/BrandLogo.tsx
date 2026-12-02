import type { CSSProperties } from 'react';

interface BrandLogoProps {
  /** 'square' renders the red rounded-square badge; 'wordmark' renders white mark on transparent */
  variant?: 'square' | 'wordmark';
  size?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Crisp SVG redraw of the DIPY BURGER mark (split-D + elongated P + BURGER).
 */
export function BrandLogo({ variant = 'square', size = 44, className, style }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role="img"
      aria-label="Dipy Burger"
      className={className}
      style={style}
    >
      {variant === 'square' && (
        <rect x="0" y="0" width="200" height="200" rx="28" fill="var(--color-brand-red, #C40807)" />
      )}

      {/* D: High-contrast split-D with chevron notch */}
      <g>
        <path
          d="M27 65 H32 V102 H27 C20 102 18 98 18 92 V75 C18 69 20 65 27 65 Z"
          fill="#FFFFFF"
        />
        <polygon points="21,88 32,68 32,99" fill="#0F0202" />
        <path
          d="M35 65 H43 C56 65 64 73 64 83.5 C64 94 56 102 43 102 H35 V99 C44 99 49 93 49 83.5 C49 74 44 68 35 68 Z"
          fill="#FFFFFF"
        />
      </g>

      {/* I: Flared serif stem */}
      <path
        d="M68 65 H88 V67 C84 68 83 71 83 76 V91 C83 96 84 99 88 100 V102 H68 V100 C72 99 73 96 73 91 V76 C73 71 72 68 68 67 Z"
        fill="#FFFFFF"
      />

      {/* P: Elongated descender stem + split crescent bowl + chevron notch */}
      <g>
        <path
          d="M93 65 H111 V128 C111 132 113 135 117 136 V138 H91 V136 C95 135 97 132 97 128 V76 C97 71 95 68 93 67 Z"
          fill="#FFFFFF"
        />
        <polygon points="99,91 111,69 111,103" fill="#0F0202" />
        <path
          d="M114 65 H122 C133 65 140 72 140 83.5 C140 95 133 102 122 102 H114 V98 C121 98 125 92 125 83.5 C125 75 121 69 114 69 Z"
          fill="#FFFFFF"
        />
      </g>

      {/* Y: High-contrast angled arms */}
      <path
        d="M142 65 H155 C154 68 156 76 160 85 L167 72 C169 68 168 66 166 65 H184 V67 C180 68 177 71 174 77 L161 102 H144 V100 C148 99 150 96 152 92 L144 72 C143 69 142 67 142 65 Z"
        fill="#FFFFFF"
      />

      {/* BURGER subtitle aligned cleanly under PY */}
      <g transform="translate(119, 134) scale(0.62, 1.05)">
        <text
          x="0"
          y="0"
          fill="#FFFFFF"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="700"
          fontSize="23"
          letterSpacing="0.5"
        >
          BURGER
        </text>
      </g>
    </svg>
  );
}
