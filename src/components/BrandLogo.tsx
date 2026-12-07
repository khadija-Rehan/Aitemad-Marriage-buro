interface BrandMarkProps {
  size?: number;
  variant?: 'maroon' | 'gold';
}

export function BrandMark({ size = 40, variant = 'maroon' }: BrandMarkProps) {
  const strokeMain = variant === 'gold' ? '#D9BA73' : '#7A0C2E';
  const strokeAccent = variant === 'gold' ? '#F3E3B8' : '#B89342';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="brand-mark-svg"
    >
      {/* Subtle outer luxury seal */}
      <circle
        cx="24"
        cy="24"
        r="21.5"
        stroke={strokeAccent}
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <circle
        cx="24"
        cy="24"
        r="18.2"
        stroke={strokeMain}
        strokeWidth="1"
        strokeOpacity="0.28"
        strokeDasharray="2 2.5"
      />

      {/* Intertwined twin wedding bands */}
      <circle
        cx="19.5"
        cy="25.5"
        r="7.2"
        stroke={strokeMain}
        strokeWidth="1.75"
      />
      <circle
        cx="28.5"
        cy="25.5"
        r="7.2"
        stroke={strokeAccent}
        strokeWidth="1.75"
      />

      {/* Delicate architectural arch / A-crown above the rings */}
      <path
        d="M15 21.5C16.8 14.2 20.6 10.5 24 10.5C27.4 10.5 31.2 14.2 33 21.5"
        stroke={strokeMain}
        strokeWidth="1.45"
        strokeLinecap="round"
      />

      {/* Tiny diamond crest at apex */}
      <path
        d="M24 7.5L26 10.2L24 12.9L22 10.2L24 7.5Z"
        fill={strokeAccent}
      />
    </svg>
  );
}

interface BrandLogoProps {
  theme?: 'light' | 'dark';
  subtitle?: string;
}

export default function BrandLogo({
  theme = 'light',
  subtitle = 'Marriage Consultancy',
}: BrandLogoProps) {
  const isDark = theme === 'dark';

  return (
    <span className={`brand-lockup ${isDark ? 'brand-lockup-dark' : ''}`}>
      <BrandMark size={40} variant={isDark ? 'gold' : 'maroon'} />
      <span className="brand-text-wrap">
        <span className="brand-main">Aitemad</span>
        <span className="brand-sub">{subtitle}</span>
      </span>
    </span>
  );
}
