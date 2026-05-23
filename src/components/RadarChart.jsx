import { useEffect, useState } from 'react'

/**
 * Hand-rolled SVG radar (spider) chart for the five pillar scores.
 * Dependency-free so it renders identically in the live app and in the
 * exported share-card PNG. Values are on a 1-5 maturity scale.
 */
export default function RadarChart({
  pillars,
  size = 360,
  levels = 5,
  animate = true,
  showLabels = true,
}) {
  const [mounted, setMounted] = useState(!animate)

  useEffect(() => {
    if (!animate) return
    const t = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(t)
  }, [animate])

  const cx = size / 2
  const cy = size / 2
  const pad = showLabels ? 58 : 18
  const R = size / 2 - pad
  const n = pillars.length

  // axis i angle, starting at top (-90deg), clockwise
  const angle = (i) => (-Math.PI / 2) + (i * 2 * Math.PI) / n

  const point = (value, i, radius = R) => {
    const r = (value / levels) * radius
    return [cx + r * Math.cos(angle(i)), cy + r * Math.sin(angle(i))]
  }

  const polygon = (value) =>
    pillars
      .map((p, i) => point(typeof value === 'number' ? value : p.rawScore ?? p.score, i).join(','))
      .join(' ')

  // concentric grid rings
  const rings = Array.from({ length: levels }, (_, idx) => {
    const lvl = idx + 1
    return pillars.map((_, i) => point(lvl, i).join(',')).join(' ')
  })

  const dataPts = pillars.map((p, i) => ({
    ...p,
    xy: point(p.rawScore ?? p.score, i),
  }))

  const labelPos = (i) => {
    const [x, y] = point(levels + 0.72, i, R)
    return [x, y]
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="Zero Trust maturity radar chart across five pillars"
      style={{ overflow: 'visible', maxWidth: '100%' }}
    >
      <defs>
        <radialGradient id="radarFill" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0.18" />
        </radialGradient>
        <linearGradient id="radarStroke" x1="0" y1="0" x2={size} y2={size}>
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
        <filter id="radarGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* grid rings */}
      {rings.map((pts, i) => (
        <polygon
          key={`ring-${i}`}
          points={pts}
          fill="none"
          stroke="rgba(140,165,220,0.13)"
          strokeWidth="1"
        />
      ))}

      {/* axes */}
      {pillars.map((_, i) => {
        const [x, y] = point(levels, i)
        return (
          <line
            key={`axis-${i}`}
            x1={cx}
            y1={cy}
            x2={x}
            y2={y}
            stroke="rgba(140,165,220,0.16)"
            strokeWidth="1"
          />
        )
      })}

      {/* data polygon */}
      <g
        style={{
          transformOrigin: `${cx}px ${cy}px`,
          transform: mounted ? 'scale(1)' : 'scale(0.02)',
          opacity: mounted ? 1 : 0,
          transition: 'transform 0.9s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease',
        }}
      >
        <polygon
          points={polygon()}
          fill="url(#radarFill)"
          stroke="url(#radarStroke)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          filter="url(#radarGlow)"
        />
        {dataPts.map((p, i) => (
          <circle
            key={`pt-${i}`}
            cx={p.xy[0]}
            cy={p.xy[1]}
            r="4.5"
            fill="#05070d"
            stroke={p.accent}
            strokeWidth="2.5"
            style={{ filter: `drop-shadow(0 0 5px ${p.accent})` }}
          />
        ))}
      </g>

      {/* labels */}
      {showLabels &&
        pillars.map((p, i) => {
          const [lx, ly] = labelPos(i)
          const anchor =
            Math.abs(lx - cx) < 6 ? 'middle' : lx > cx ? 'start' : 'end'
          return (
            <g key={`lbl-${i}`}>
              <text
                x={lx}
                y={ly}
                textAnchor={anchor}
                dominantBaseline="middle"
                fill="#e8edf7"
                fontSize="13"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
              >
                {p.name}
              </text>
              <text
                x={lx}
                y={ly + 15}
                textAnchor={anchor}
                dominantBaseline="middle"
                fill={p.accent}
                fontSize="11"
                fontWeight="700"
                fontFamily="'JetBrains Mono', monospace"
              >
                {p.score.toFixed(1)}
              </text>
            </g>
          )
        })}
    </svg>
  )
}
