const GOLD_DARK  = '#a0720a'
const GOLD       = '#c8960c'
const GOLD_LIGHT = '#e8b830'

export default function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-4 px-6">

      {/* Left twisted vine */}
      <svg width="160" height="28" viewBox="0 0 160 28" fill="none" className="shrink-0">
        <defs>
          <linearGradient id="vineL" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor={GOLD_DARK} stopOpacity="0" />
            <stop offset="40%"  stopColor={GOLD} stopOpacity="0.7" />
            <stop offset="100%" stopColor={GOLD_LIGHT} stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Main wavy vine stem */}
        <path
          d="M 0 14 C 20 14, 25 6, 40 14 C 55 22, 60 6, 75 14 C 90 22, 95 6, 110 14 C 125 22, 130 8, 160 14"
          stroke="url(#vineL)" strokeWidth="1.8" strokeLinecap="round" fill="none"
        />

        {/* Small leaf sprigs top */}
        <path d="M 38 14 C 34 8, 28 6, 30 10" stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8"/>
        <path d="M 73 14 C 69 7, 63 5, 65 10" stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8"/>
        <path d="M 108 14 C 104 7, 98 6, 100 11" stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8"/>

        {/* Small leaf sprigs bottom */}
        <path d="M 55 14 C 51 20, 45 22, 47 18" stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8"/>
        <path d="M 90 14 C 86 21, 80 22, 82 18" stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8"/>
        <path d="M 128 14 C 124 21, 118 22, 120 18" stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8"/>

        {/* Tiny dot berries */}
        <circle cx="30"  cy="10" r="1.8" fill={GOLD} opacity="0.7"/>
        <circle cx="65"  cy="10" r="1.8" fill={GOLD} opacity="0.7"/>
        <circle cx="100" cy="11" r="1.8" fill={GOLD} opacity="0.7"/>
        <circle cx="47"  cy="18" r="1.8" fill={GOLD_LIGHT} opacity="0.6"/>
        <circle cx="82"  cy="18" r="1.8" fill={GOLD_LIGHT} opacity="0.6"/>
        <circle cx="120" cy="18" r="1.8" fill={GOLD_LIGHT} opacity="0.6"/>
      </svg>

      {/* Centre lotus */}
      <svg width="36" height="36" viewBox="0 0 200 200" fill="none" className="shrink-0">
        <defs>
          <linearGradient id="lotusDiv" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor={GOLD_DARK} />
            <stop offset="50%"  stopColor={GOLD_LIGHT} />
            <stop offset="100%" stopColor={GOLD_DARK} />
          </linearGradient>
        </defs>
        <path d="M100 140 C 84 116, 78 88, 100 54 C 122 88, 116 116, 100 140 Z" stroke="url(#lotusDiv)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M100 140 C 80 120, 64 96, 68 62 C 88 78, 98 116, 100 140 Z" stroke="url(#lotusDiv)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M100 140 C 120 120, 136 96, 132 62 C 112 78, 102 116, 100 140 Z" stroke="url(#lotusDiv)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M100 142 C 76 126, 52 108, 48 76 C 72 86, 94 120, 100 142 Z" stroke="url(#lotusDiv)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M100 142 C 124 126, 148 108, 152 76 C 128 86, 106 120, 100 142 Z" stroke="url(#lotusDiv)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M100 144 C 72 132, 44 118, 34 88 C 62 94, 90 126, 100 144 Z" stroke="url(#lotusDiv)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M100 144 C 128 132, 156 118, 166 88 C 138 94, 110 126, 100 144 Z" stroke="url(#lotusDiv)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M100 146 C 70 140, 42 136, 28 112 C 56 116, 86 136, 100 146 Z" stroke="url(#lotusDiv)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M100 146 C 130 140, 158 136, 172 112 C 144 116, 114 136, 100 146 Z" stroke="url(#lotusDiv)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="100" cy="122" r="5" stroke="url(#lotusDiv)" strokeWidth="4"/>
      </svg>

      {/* Right twisted vine (mirrored) */}
      <svg width="160" height="28" viewBox="0 0 160 28" fill="none" className="shrink-0" style={{ transform: 'scaleX(-1)' }}>
        <defs>
          <linearGradient id="vineR" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor={GOLD_DARK} stopOpacity="0" />
            <stop offset="40%"  stopColor={GOLD} stopOpacity="0.7" />
            <stop offset="100%" stopColor={GOLD_LIGHT} stopOpacity="1" />
          </linearGradient>
        </defs>

        <path
          d="M 0 14 C 20 14, 25 6, 40 14 C 55 22, 60 6, 75 14 C 90 22, 95 6, 110 14 C 125 22, 130 8, 160 14"
          stroke="url(#vineR)" strokeWidth="1.8" strokeLinecap="round" fill="none"
        />

        <path d="M 38 14 C 34 8, 28 6, 30 10"   stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8"/>
        <path d="M 73 14 C 69 7, 63 5, 65 10"   stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8"/>
        <path d="M 108 14 C 104 7, 98 6, 100 11" stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8"/>

        <path d="M 55 14 C 51 20, 45 22, 47 18"  stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8"/>
        <path d="M 90 14 C 86 21, 80 22, 82 18"  stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8"/>
        <path d="M 128 14 C 124 21, 118 22, 120 18" stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8"/>

        <circle cx="30"  cy="10" r="1.8" fill={GOLD} opacity="0.7"/>
        <circle cx="65"  cy="10" r="1.8" fill={GOLD} opacity="0.7"/>
        <circle cx="100" cy="11" r="1.8" fill={GOLD} opacity="0.7"/>
        <circle cx="47"  cy="18" r="1.8" fill={GOLD_LIGHT} opacity="0.6"/>
        <circle cx="82"  cy="18" r="1.8" fill={GOLD_LIGHT} opacity="0.6"/>
        <circle cx="120" cy="18" r="1.8" fill={GOLD_LIGHT} opacity="0.6"/>
      </svg>

    </div>
  )
}
