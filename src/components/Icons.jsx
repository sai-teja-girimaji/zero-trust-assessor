// Inline SVG icon set — keeps the bundle dependency-free and lets icons inherit
// currentColor for per-pillar accent theming.

const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function PillarIcon({ name, size = 20 }) {
  const p = { ...base, width: size, height: size }
  switch (name) {
    case 'identity':
      return (
        <svg {...p}>
          <circle cx="12" cy="8" r="3.2" />
          <path d="M5.5 19a6.5 6.5 0 0 1 13 0" />
        </svg>
      )
    case 'device':
      return (
        <svg {...p}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" />
        </svg>
      )
    case 'network':
      return (
        <svg {...p}>
          <circle cx="12" cy="5" r="2" />
          <circle cx="5" cy="18" r="2" />
          <circle cx="19" cy="18" r="2" />
          <path d="M12 7v4m0 0-5 5m5-5 5 5" />
        </svg>
      )
    case 'application':
      return (
        <svg {...p}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M7 6.5h.01M9.5 6.5h.01" />
        </svg>
      )
    case 'data':
      return (
        <svg {...p}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
          <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
        </svg>
      )
    default:
      return null
  }
}

export function ShieldIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id="shieldgrad" x1="0" y1="0" x2="24" y2="24">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
      </defs>
      <path
        d="M12 3l7 2.5v5.2c0 4.3-2.9 8.1-7 9.3-4.1-1.2-7-5-7-9.3V5.5L12 3z"
        stroke="url(#shieldgrad)"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="rgba(34,211,238,0.08)"
      />
      <path
        d="M9 12l2.2 2.2L15.2 10"
        stroke="url(#shieldgrad)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Icon({ name, size = 18 }) {
  const p = { ...base, width: size, height: size }
  switch (name) {
    case 'arrow-right':
      return (
        <svg {...p}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )
    case 'arrow-left':
      return (
        <svg {...p}>
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
      )
    case 'download':
      return (
        <svg {...p}>
          <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
        </svg>
      )
    case 'link':
      return (
        <svg {...p}>
          <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.5 1.5" />
          <path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1.5-1.5" />
        </svg>
      )
    case 'restart':
      return (
        <svg {...p}>
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      )
    case 'check':
      return (
        <svg {...p}>
          <path d="M5 12l4 4L19 7" />
        </svg>
      )
    case 'spark':
      return (
        <svg {...p}>
          <path d="M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
        </svg>
      )
    case 'clock':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      )
    case 'layers':
      return (
        <svg {...p}>
          <path d="M12 3l9 5-9 5-9-5 9-5z" />
          <path d="M3 13l9 5 9-5" />
        </svg>
      )
    case 'lock':
      return (
        <svg {...p}>
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
      )
    default:
      return null
  }
}
