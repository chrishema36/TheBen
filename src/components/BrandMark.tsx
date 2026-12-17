import { useId } from 'react';

export function TheBenCrest({ className = 'h-[43px] w-[37px]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 37 43"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Architectural Crown / Winged TB Monogram Crest */}
      <path
        d="M18.5 1L25.5 7.5L35 4.5L32.5 18.5C32.5 29.2 26.5 37.8 18.5 42C10.5 37.8 4.5 29.2 4.5 18.5L2 4.5L11.5 7.5L18.5 1Z"
        fill="currentColor"
      />
      <path
        d="M10.5 13.5H26.5V17.5H20.7V32H16.3V17.5H10.5V13.5Z"
        fill="#0B0B0A"
        className="mix-blend-normal"
      />
      <circle cx="13" cy="22.5" r="2.1" fill="#0B0B0A" />
      <circle cx="24" cy="22.5" r="2.1" fill="#0B0B0A" />
    </svg>
  );
}

export function TheBenSignature({
  className = '',
  drawn = false,
  isSvgStroke = false,
}: {
  className?: string;
  drawn?: boolean;
  isSvgStroke?: boolean;
}) {
  if (isSvgStroke) {
    return (
      <svg
        viewBox="0 0 320 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="The Ben signature"
      >
        {/* Calligraphic stroke path for footer animated draw-in */}
        <path
          d="M22 44 C56 30, 102 22, 140 24 C104 28, 84 42, 68 88 M92 26 C88 52, 82 72, 76 86 C86 64, 100 54, 108 58 C116 62, 106 82, 118 82 C128 82, 142 68, 148 58 C152 52, 140 52, 136 64 C132 76, 144 84, 158 74 M192 28 C184 52, 178 72, 174 88 M172 34 C202 22, 232 24, 224 44 C218 56, 194 58, 184 58 C210 58, 228 66, 218 82 C208 94, 182 92, 174 84 M236 70 C246 66, 256 56, 252 52 C246 48, 234 60, 234 74 C234 86, 248 86, 260 72 M266 56 C264 68, 262 78, 260 84 C268 68, 278 54, 286 58 C294 62, 284 82, 294 82 C302 82, 310 72, 314 64"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          className={`signature-stroke ${drawn ? 'is-drawn' : ''}`}
        />
      </svg>
    );
  }

  return (
    <span
      className={`inline-block font-[family-name:var(--font-signature)] ${className}`}
      style={{ fontFamily: 'var(--font-signature)' }}
    >
      The Ben
    </span>
  );
}

export function DoubleQuoteMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 116 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Opening double quotes */}
      <path
        d="M21 2C11.2 6.8 5.2 15.6 5.2 26.8C5.2 35.4 10.6 40.6 17.8 40.6C24.2 40.6 28.8 36 28.8 29.8C28.8 24 24.4 19.6 18.8 19.6C17 19.6 15.4 20 14.2 20.6C15.2 14.2 19.4 9.2 25.4 6.2L21 2ZM47.8 2C38 6.8 32 15.6 32 26.8C32 35.4 37.4 40.6 44.6 40.6C51 40.6 55.6 36 55.6 29.8C55.6 24 51.2 19.6 45.6 19.6C43.8 19.6 42.2 20 41 20.6C42 14.2 46.2 9.2 52.2 6.2L47.8 2Z"
        fill="currentColor"
      />
      {/* Closing double quotes */}
      <path
        d="M68.2 40C78 35.2 84 26.4 84 15.2C84 6.6 78.6 1.4 71.4 1.4C65 1.4 60.4 6 60.4 12.2C60.4 18 64.8 22.4 70.4 22.4C72.2 22.4 73.8 22 75 21.4C74 27.8 69.8 32.8 63.8 35.8L68.2 40ZM95 40C104.8 35.2 110.8 26.4 110.8 15.2C110.8 6.6 105.4 1.4 98.2 1.4C91.8 1.4 87.2 6 87.2 12.2C87.2 18 91.6 22.4 97.2 22.4C99 22.4 100.6 22 101.8 21.4C100.8 27.8 96.6 32.8 90.6 35.8L95 40Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function GoldCardFrame({
  image,
  alt,
  className = '',
  badgeText,
}: {
  image: string;
  alt: string;
  className?: string;
  badgeText?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `card-clip-${uid}`;
  const gradId = `card-gold-${uid}`;
  const sheenId = `card-sheen-${uid}`;

  return (
    <div
      className={`group/card relative aspect-[1036/1519] overflow-hidden rounded-[2.9%/2%] bg-[#1a0f02] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] ${className}`}
    >
      {/* Clipped interior artwork */}
      <svg
        viewBox="0 0 1036 1519"
        className="pointer-events-none absolute inset-0 size-full"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <polygon points="35,36 1001,36 1001,410 906,501 906,942 984,1033 984,1479 404,1479 326,1352 35,1352" />
          </clipPath>
          <linearGradient id={gradId} x1="0" y1="0" x2="1036" y2="1519" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8f4f00" />
            <stop offset="10%" stopColor="#ffc414" />
            <stop offset="22%" stopColor="#ffe36a" />
            <stop offset="32%" stopColor="#f0a800" />
            <stop offset="42%" stopColor="#b86c00" />
            <stop offset="54%" stopColor="#ffbf12" />
            <stop offset="66%" stopColor="#ffdd55" />
            <stop offset="76%" stopColor="#f2ae00" />
            <stop offset="86%" stopColor="#a65f00" />
            <stop offset="94%" stopColor="#ffcc22" />
            <stop offset="100%" stopColor="#9a5600" />
          </linearGradient>
          <linearGradient id={sheenId} x1="0" y1="0" x2="0" y2="1519" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fff6c8" stopOpacity="0.45" />
            <stop offset="40%" stopColor="#fff2b0" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#8f4f00" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Metallic gold card frame */}
        <rect x="0" y="0" width="1036" height="1519" rx="30" fill={`url(#${gradId})`} />
        <rect x="0" y="0" width="1036" height="1519" rx="30" fill={`url(#${sheenId})`} />

        {/* Clipped photo inside notched bezel */}
        <image
          href={image}
          x="30"
          y="30"
          width="976"
          height="1455"
          preserveAspectRatio="xMidYMin slice"
          clipPath={`url(#${clipId})`}
        />

        {/* Subtle inner bevel stroke */}
        <polygon
          points="35,36 1001,36 1001,410 906,501 906,942 984,1033 984,1479 404,1479 326,1352 35,1352"
          fill="none"
          stroke="#fff2b0"
          strokeOpacity="0.5"
          strokeWidth="3"
        />
      </svg>

      {/* Accessible img backup for screen readers / fallback */}
      <img src={image} alt={alt} className="sr-only" />

      {/* Bottom-left metallic tab badge */}
      {badgeText && (
        <div className="pointer-events-none absolute bottom-[2.2%] left-[4%] z-10 font-mono text-[clamp(8px,0.7vw,11px)] font-bold uppercase tracking-[0.14em] text-[#241400]">
          {badgeText}
        </div>
      )}

      {/* Hover sheen glint */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />
    </div>
  );
}

export function InstagramIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function XIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

export function SpotifyIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 15c2.5-.8 5.6-.6 7.8.5" />
      <path d="M7.2 12c3.2-1 7-.7 9.6.7" />
      <path d="M6.5 9c3.8-1.2 8.4-.9 11.4.8" />
    </svg>
  );
}
