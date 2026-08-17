interface ServiceThumbnailProps {
  variant: number
  className?: string
}

// Four small abstract patterns, one per service — kept purely vector so
// the cards don't depend on external photography. Each references the
// crimson accent at low opacity so it reads as a family, not four
// unrelated graphics.
export function ServiceThumbnail({ variant, className }: ServiceThumbnailProps) {
  const common = 'h-full w-full'

  switch (variant % 4) {
    case 0:
      // Long-Form & Podcast Editing — concentric arcs, a shot being framed
      return (
        <svg viewBox="0 0 320 160" className={`${common} ${className ?? ''}`} aria-hidden="true">
          <circle cx="160" cy="80" r="70" fill="none" stroke="var(--color-border)" strokeWidth="1" />
          <circle cx="160" cy="80" r="48" fill="none" stroke="var(--color-border-crimson)" strokeWidth="1" />
          <circle cx="160" cy="80" r="26" fill="none" stroke="var(--color-crimson)" strokeWidth="1.5" />
          <circle cx="160" cy="80" r="4" fill="var(--color-crimson)" />
        </svg>
      )
    case 1:
      // Shorts, Reels & TikTok Clipping — ascending line, momentum
      return (
        <svg viewBox="0 0 320 160" className={`${common} ${className ?? ''}`} aria-hidden="true">
          <path
            d="M20 130 L100 90 L160 105 L220 45 L300 30"
            fill="none"
            stroke="var(--color-crimson)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[
            [20, 130],
            [100, 90],
            [160, 105],
            [220, 45],
            [300, 30],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="var(--color-crimson)" />
          ))}
          <path d="M20 150 L300 150" stroke="var(--color-border)" strokeWidth="1" />
        </svg>
      )
    case 2:
      // Motion Graphics, Color & Sound — a grid finding order
      return (
        <svg viewBox="0 0 320 160" className={`${common} ${className ?? ''}`} aria-hidden="true">
          {Array.from({ length: 5 }).map((_, row) =>
            Array.from({ length: 9 }).map((_, col) => {
              const active = (row + col) % 5 === 0
              return (
                <rect
                  key={`${row}-${col}`}
                  x={20 + col * 32}
                  y={20 + row * 28}
                  width="14"
                  height="14"
                  rx="2"
                  fill={active ? 'var(--color-crimson)' : 'var(--color-border)'}
                  opacity={active ? 0.9 : 0.5}
                />
              )
            })
          )}
        </svg>
      )
    default:
      // Multi-Platform Publishing — connected nodes, one upload reaching every platform
      return (
        <svg viewBox="0 0 320 160" className={`${common} ${className ?? ''}`} aria-hidden="true">
          <line x1="160" y1="80" x2="70" y2="40" stroke="var(--color-border)" strokeWidth="1" />
          <line x1="160" y1="80" x2="70" y2="120" stroke="var(--color-border)" strokeWidth="1" />
          <line x1="160" y1="80" x2="250" y2="40" stroke="var(--color-border)" strokeWidth="1" />
          <line x1="160" y1="80" x2="250" y2="120" stroke="var(--color-border)" strokeWidth="1" />
          <circle cx="70" cy="40" r="7" fill="var(--color-surface-2)" stroke="var(--color-border)" />
          <circle cx="70" cy="120" r="7" fill="var(--color-surface-2)" stroke="var(--color-border)" />
          <circle cx="250" cy="40" r="7" fill="var(--color-surface-2)" stroke="var(--color-border)" />
          <circle cx="250" cy="120" r="7" fill="var(--color-surface-2)" stroke="var(--color-border)" />
          <circle cx="160" cy="80" r="12" fill="var(--color-crimson)" />
        </svg>
      )
  }
}
