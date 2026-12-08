interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 38, className = '' }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id="ec-shield-bg" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1F1F26" />
          <stop offset="55%" stopColor="#09090B" />
          <stop offset="100%" stopColor="#18181E" />
        </linearGradient>
        <linearGradient id="ec-crimson" x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="50%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
        <linearGradient id="ec-chrome" x1="16" y1="20" x2="48" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#E4E4E7" />
          <stop offset="100%" stopColor="#A1A1AA" />
        </linearGradient>
      </defs>

      {/* Outer Metallic Crest Shield */}
      <path
        d="M32 3L55 11.5V30.5C55 44.8 45.2 55.2 32 61C18.8 55.2 9 44.8 9 30.5V11.5L32 3Z"
        fill="url(#ec-shield-bg)"
        stroke="url(#ec-crimson)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Inner Precision Bevel Frame */}
      <path
        d="M32 7.2L50.8 14.2V30.2C50.8 42.1 42.6 51.1 32 56.2C21.4 51.1 13.2 42.1 13.2 30.2V14.2L32 7.2Z"
        stroke="#3F3F46"
        strokeWidth="1"
      />

      {/* Dynamic Crimson Speed Wing */}
      <path
        d="M15.5 28.5C20.5 20.5 27.5 17.5 37.5 17.5C43 17.5 46.8 19.6 49 22.8C44.5 20.6 39.2 19.8 33.8 20.4C26.4 21.2 20.5 24 15.5 28.5Z"
        fill="url(#ec-crimson)"
      />

      {/* Sleek Automotive Silhouette */}
      <path
        d="M15.5 34.8L20.4 27.9C21.6 26.2 23.5 25.2 25.6 25.2H38.4C40.5 25.2 42.4 26.2 43.6 27.9L48.5 34.8C49.1 35.7 48.5 37 47.4 37H16.6C15.5 37 14.9 35.7 15.5 34.8Z"
        fill="url(#ec-chrome)"
      />

      {/* Windshield Visor Cutout */}
      <path
        d="M21.8 29.2L24.2 26.6H39.8L42.2 29.2H21.8Z"
        fill="#09090B"
      />

      {/* Twin LED Headlight Blades + Crimson Grille Center */}
      <path d="M18.2 32.8L24.2 31.6" stroke="#09090B" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M45.8 32.8L39.8 31.6" stroke="#09090B" strokeWidth="2.1" strokeLinecap="round" />
      <rect x="27.5" y="31.2" width="9" height="3" rx="1.5" fill="#DC2626" />

      {/* Precision Track Lines */}
      <path d="M19 41.8H45" stroke="#E4E4E7" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 46.5H40" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
