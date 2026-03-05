/**
 * SVG illustration of people playing and being happy.
 * 5 people on large screens (md+), 3 people on small. No ground box; people only (no black/ink strokes).
 */

export function HappyPeopleIllustration({ className = '' }) {
  return (
    <div
      className={`happy-people-illustration absolute bottom-0 left-0 right-0 w-full shrink-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <svg
        viewBox="0 0 400 95"
        preserveAspectRatio="xMidYMax meet"
        className="block h-full w-full"
        fill="none"
      >
        {/* Person 1 - left (always visible) */}
        <g transform="translate(28, 35)">
          <circle cx="16" cy="14" r="12" fill="var(--theme-primary)" opacity="0.92" />
          <ellipse cx="16" cy="48" rx="14" ry="18" fill="var(--theme-primary)" opacity="0.92" />
          <path d="M0 32 L-6 16 M32 34 L38 22" stroke="var(--theme-primary)" strokeWidth="3.5" strokeLinecap="round" opacity="0.92" />
        </g>
        {/* Person 2 - left-center (md+ only) */}
        <g className="hidden md:block" transform="translate(95, 38)">
          <circle cx="14" cy="12" r="11" fill="var(--theme-primary)" opacity="0.9" />
          <ellipse cx="14" cy="44" rx="12" ry="16" fill="var(--theme-primary)" opacity="0.9" />
          <path d="M-2 30 L-6 18 M30 32 L36 22" stroke="var(--theme-primary)" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
        </g>
        {/* Person 3 - center (always visible) */}
        <g transform="translate(178, 25)">
          <circle cx="22" cy="14" r="14" fill="var(--theme-primary)" opacity="0.95" />
          <ellipse cx="22" cy="52" rx="18" ry="22" fill="var(--theme-primary)" opacity="0.95" />
          <path d="M4 36 L-4 12 M40 36 L48 12" stroke="var(--theme-primary)" strokeWidth="4" strokeLinecap="round" opacity="0.95" />
        </g>
        {/* Person 4 - right-center (md+ only) */}
        <g className="hidden md:block" transform="translate(265, 38)">
          <circle cx="14" cy="12" r="11" fill="var(--theme-primary)" opacity="0.9" />
          <ellipse cx="14" cy="44" rx="12" ry="16" fill="var(--theme-primary)" opacity="0.9" />
          <path d="M-2 30 L-6 18 M30 32 L36 22" stroke="var(--theme-primary)" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
        </g>
        {/* Person 5 - right (always visible) */}
        <g transform="translate(338, 38)">
          <circle cx="18" cy="14" r="12" fill="var(--theme-primary)" opacity="0.92" />
          <ellipse cx="18" cy="48" rx="14" ry="18" fill="var(--theme-primary)" opacity="0.92" />
          <path d="M0 32 L-6 16 M36 34 L42 22" stroke="var(--theme-primary)" strokeWidth="3.5" strokeLinecap="round" opacity="0.92" />
        </g>
      </svg>
    </div>
  )
}
