import type { VehicleCategory } from '../data/fleet';

interface VehicleIllustrationProps {
  category: VehicleCategory;
  brand: string;
  model: string;
  accentHex: string;
}

export function VehicleIllustration({
  category,
  brand,
  model,
  accentHex,
}: VehicleIllustrationProps) {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-br from-[#121216] via-[#18181D] to-[#09090B] text-white overflow-hidden select-none">
      <div
        className="absolute -right-12 -top-12 w-44 h-44 rounded-full opacity-20 blur-2xl pointer-events-none"
        style={{ backgroundColor: accentHex }}
      />
      <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
        <span>{brand}</span>
        <span>{category}</span>
      </div>

      <div className="my-auto py-3 flex items-center justify-center">
        {category === 'Hatchback' ? (
          <svg
            viewBox="0 0 260 100"
            className="w-4/5 h-auto drop-shadow-md"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M28 66 L36 45 C42 32 58 26 84 26 L142 26 C168 26 184 36 196 47 L226 52 C233 54 236 59 236 66 Z"
              fill="#27272A"
              stroke="#E4E4E7"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M78 31 L140 31 C159 31 172 38 182 47 L66 47 C70 39 73 33 78 31 Z"
              fill="#09090B"
              stroke="#71717A"
              strokeWidth="1.5"
            />
            <line x1="118" y1="31" x2="118" y2="47" stroke="#52525B" strokeWidth="1.5" />
            <circle cx="72" cy="68" r="16" fill="#09090B" stroke="#E4E4E7" strokeWidth="2.5" />
            <circle cx="72" cy="68" r="7" fill={accentHex} />
            <circle cx="192" cy="68" r="16" fill="#09090B" stroke="#E4E4E7" strokeWidth="2.5" />
            <circle cx="192" cy="68" r="7" fill={accentHex} />
            <path d="M222 54 L234 57" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        ) : category === '7-Seater MPV' ? (
          <svg
            viewBox="0 0 260 100"
            className="w-4/5 h-auto drop-shadow-md"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M22 66 L26 34 C30 24 44 20 66 20 L166 20 C188 20 202 32 214 45 L234 50 C239 52 242 58 242 66 Z"
              fill="#27272A"
              stroke="#E4E4E7"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M44 26 L163 26 C179 26 192 34 201 44 L40 44 Z"
              fill="#09090B"
              stroke="#71717A"
              strokeWidth="1.5"
            />
            <line x1="94" y1="26" x2="94" y2="44" stroke="#52525B" strokeWidth="1.5" />
            <line x1="144" y1="26" x2="144" y2="44" stroke="#52525B" strokeWidth="1.5" />
            <circle cx="68" cy="68" r="16" fill="#09090B" stroke="#E4E4E7" strokeWidth="2.5" />
            <circle cx="68" cy="68" r="7" fill={accentHex} />
            <circle cx="196" cy="68" r="16" fill="#09090B" stroke="#E4E4E7" strokeWidth="2.5" />
            <circle cx="196" cy="68" r="7" fill={accentHex} />
            <path d="M228 52 L240 56" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 260 100"
            className="w-4/5 h-auto drop-shadow-md"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M24 65 L30 38 C35 26 48 21 72 21 L154 21 C176 21 190 32 204 44 L230 48 C236 50 239 56 239 65 Z"
              fill="#27272A"
              stroke="#E4E4E7"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M62 27 L151 27 C168 27 180 34 190 43 L54 43 Z"
              fill="#09090B"
              stroke="#71717A"
              strokeWidth="1.5"
            />
            <line x1="114" y1="27" x2="114" y2="43" stroke="#52525B" strokeWidth="1.5" />
            <circle cx="68" cy="67" r="17" fill="#09090B" stroke="#E4E4E7" strokeWidth="2.5" />
            <circle cx="68" cy="67" r="8" fill={accentHex} />
            <circle cx="196" cy="67" r="17" fill="#09090B" stroke="#E4E4E7" strokeWidth="2.5" />
            <circle cx="196" cy="67" r="8" fill={accentHex} />
            <path d="M225 50 L237 54" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        )}
      </div>

      <div className="flex items-end justify-between border-t border-white/10 pt-2.5">
        <span className="font-display text-sm font-semibold text-white truncate">
          {model}
        </span>
        <span className="text-[11px] font-mono text-[#DC2626] shrink-0">
          Inspected · Ready
        </span>
      </div>
    </div>
  );
}
