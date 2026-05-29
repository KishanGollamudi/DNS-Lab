// Shared lotus SVG component matching the reference image:
// Bold filled-outline style, 5 upright petals, 2 wide side leaves, clean symmetrical silhouette

export function LotusIcon({ size = 48, gradient = 'lotusShared' }: { size?: number; gradient?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradient} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#a0720a" />
          <stop offset="45%"  stopColor="#e8b830" />
          <stop offset="100%" stopColor="#a0720a" />
        </linearGradient>
      </defs>

      {/* ── Left side leaf ── wide, sweeping outward and down */}
      <path
        d="M100 148 C 85 145, 55 138, 28 150 C 30 132, 50 118, 75 122 C 88 124, 96 136, 100 148 Z"
        stroke={`url(#${gradient})`} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round"
      />

      {/* ── Right side leaf ── mirrored */}
      <path
        d="M100 148 C 115 145, 145 138, 172 150 C 170 132, 150 118, 125 122 C 112 124, 104 136, 100 148 Z"
        stroke={`url(#${gradient})`} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round"
      />

      {/* ── Far-left petal ── low, wide, nearly horizontal */}
      <path
        d="M100 145 C 88 140, 62 132, 42 118 C 48 104, 68 102, 84 112 C 93 118, 98 134, 100 145 Z"
        stroke={`url(#${gradient})`} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round"
      />

      {/* ── Far-right petal ── mirrored */}
      <path
        d="M100 145 C 112 140, 138 132, 158 118 C 152 104, 132 102, 116 112 C 107 118, 102 134, 100 145 Z"
        stroke={`url(#${gradient})`} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round"
      />

      {/* ── Inner-left petal ── */}
      <path
        d="M100 143 C 90 128, 74 108, 76 80 C 88 88, 97 118, 100 143 Z"
        stroke={`url(#${gradient})`} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round"
      />

      {/* ── Inner-right petal ── */}
      <path
        d="M100 143 C 110 128, 126 108, 124 80 C 112 88, 103 118, 100 143 Z"
        stroke={`url(#${gradient})`} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round"
      />

      {/* ── Centre petal ── tallest, most prominent */}
      <path
        d="M100 143 C 86 120, 80 92, 100 55 C 120 92, 114 120, 100 143 Z"
        stroke={`url(#${gradient})`} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"
      />

      {/* ── Base arc connecting everything ── */}
      <path
        d="M 42 118 Q 70 148, 100 150 Q 130 148, 158 118"
        stroke={`url(#${gradient})`} strokeWidth="4.5" strokeLinecap="round" fill="none"
      />
    </svg>
  )
}
