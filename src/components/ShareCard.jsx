import { forwardRef } from 'react'
import { ShieldIcon } from './Icons'
import RadarChart from './RadarChart'

const fmtDate = () =>
  new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

/**
 * The exportable summary card. Rendered to PNG via html-to-image, so it must be
 * fully self-contained and avoid relying on parent layout.
 */
const ShareCard = forwardRef(function ShareCard({ results, variant = 'bars' }, ref) {
  const { overall, overallStage, pillars } = results

  return (
    <div className="share-card" ref={ref}>
      <div className="sc-grid-bg" />
      <div className="sc-inner">
        <div className="sc-top">
          <div className="sc-brand">
            <span className="logo">
              <ShieldIcon size={18} />
            </span>
            Zero Trust Maturity
          </div>
          <div className="sc-date">{fmtDate()} · CISA ZTMM v2.0</div>
        </div>

        <div className="sc-main">
          <div className="sc-score">
            <div>
              <span className="num">{overall.toFixed(1)}</span>
              <span className="of"> / 5.0</span>
            </div>
            <div className="lbl">Overall maturity</div>
            <div className="chip" style={{ color: overallStage.tone }}>
              <span className="d" />
              {overallStage.label}
            </div>
          </div>

          {variant === 'radar' ? (
            <div style={{ flex: 1, display: 'grid', placeItems: 'center' }}>
              <RadarChart pillars={pillars} size={220} animate={false} showLabels={false} />
            </div>
          ) : (
            <div className="sc-bars">
              {pillars.map((p) => (
                <div className="sc-bar" key={p.id}>
                  <span className="n">{p.name}</span>
                  <span className="track">
                    <span
                      className="f"
                      style={{
                        width: `${(p.score / 5) * 100}%`,
                        background: `linear-gradient(90deg, ${p.accent}, ${p.accent}aa)`,
                      }}
                    />
                  </span>
                  <span className="v">{p.score.toFixed(1)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="sc-foot">
          <span>zero-trust-maturity-assessor</span>
          <span>5 pillars · identity · device · network · application · data</span>
        </div>
      </div>
    </div>
  )
})

export default ShareCard
