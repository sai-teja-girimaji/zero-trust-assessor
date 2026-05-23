import { useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import RadarChart from './RadarChart'
import ShareCard from './ShareCard'
import { Icon, PillarIcon } from './Icons'
import { STAGES } from '../data/questions'
import { buildShareUrl } from '../utils/share'

export default function Results({ results, answers, onRestart }) {
  const { overall, overallStage, pillars } = results
  const cardRef = useRef(null)
  const [toast, setToast] = useState('')
  const [busy, setBusy] = useState(false)

  const flash = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2400)
  }

  const downloadCard = async () => {
    if (!cardRef.current) return
    setBusy(true)
    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: '#070a12',
      })
      const a = document.createElement('a')
      a.download = `zero-trust-maturity-${overall.toFixed(1)}.png`
      a.href = dataUrl
      a.click()
      flash('Summary card downloaded')
    } catch (e) {
      console.error(e)
      flash('Could not export image')
    } finally {
      setBusy(false)
    }
  }

  const copyLink = async () => {
    const url = buildShareUrl(answers)
    try {
      await navigator.clipboard.writeText(url)
      flash('Shareable link copied')
    } catch {
      window.prompt('Copy this link:', url)
    }
  }

  // sort recommendations by lowest score first (highest priority)
  const ranked = [...pillars].sort((a, b) => a.rawScore - b.rawScore)
  const stageIndex = STAGES.findIndex((s) => s.label === overallStage.label)

  return (
    <div className="results">
      <div className="results-head">
        <span className="eyebrow">Assessment complete</span>
        <h1>Your Zero Trust Maturity</h1>
      </div>

      <div className="results-grid">
        <div className="radar-panel panel">
          <div className="panel-title">Pillar radar</div>
          <RadarChart pillars={pillars} size={360} />
        </div>

        <div className="overall-panel panel">
          <div className="panel-title" style={{
            fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.16em',
            textTransform: 'uppercase', color: 'var(--text-dim)'
          }}>
            Overall score
          </div>
          <div className="overall-score">
            <span className="big">{overall.toFixed(1)}</span>
            <span className="outof">/ 5.0</span>
          </div>
          <div className="stage-chip" style={{ color: overallStage.tone }}>
            <span className="stage-dot" />
            {overallStage.label}
          </div>
          <p className="stage-desc">{stageDescription(overallStage.label)}</p>

          <div className="stage-ladder" style={{ color: overallStage.tone }}>
            {STAGES.map((s, i) => (
              <div key={s.label} className={'rung' + (i <= stageIndex ? ' on' : '')}>
                <div className="bar" />
                {s.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* per-pillar breakdown */}
      <div className="breakdown panel">
        <div className="panel-title">Pillar scores</div>
        {pillars.map((p) => (
          <div className="pillar-row" key={p.id}>
            <div className="pr-name">
              <span className="swatch" style={{ background: p.accent }} />
              <span style={{ color: p.accent, display: 'flex' }}>
                <PillarIcon name={p.icon} size={17} />
              </span>
              {p.name}
            </div>
            <div className="pr-bar">
              <div
                className="fill"
                style={{
                  width: `${(p.score / 5) * 100}%`,
                  background: `linear-gradient(90deg, ${p.accent}, ${p.accent}99)`,
                  boxShadow: `0 0 12px ${p.accent}66`,
                }}
              />
            </div>
            <div className="pr-score">
              <span>{p.score.toFixed(1)}<span style={{ color: 'var(--text-faint)', fontSize: 12 }}> / 5</span></span>
              <span className="stage" style={{ color: p.stage.tone }}>{p.stage.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* recommendations */}
      <div className="recs panel">
        <div className="panel-title">Prioritized next steps</div>
        {ranked.map((p, i) => (
          <div className="rec-item" key={p.id}>
            <div className="rec-mark" style={{ color: p.accent, borderColor: `${p.accent}55` }}>
              {i + 1}
            </div>
            <div className="rec-body">
              <div className="rec-title">
                {p.name}
                <span className="tag" style={{ color: p.stage.tone }}>{p.stage.label}</span>
              </div>
              <p>{p.recommendation}</p>
            </div>
          </div>
        ))}
      </div>

      {/* shareable card */}
      <div className="sharecard-wrap">
        <div className="sc-head">
          <div className="panel-title">Shareable summary card</div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-ghost" onClick={copyLink}>
              <Icon name="link" /> Copy link
            </button>
            <button className="btn btn-primary" onClick={downloadCard} disabled={busy}>
              <Icon name="download" /> {busy ? 'Rendering…' : 'Download PNG'}
            </button>
          </div>
        </div>
        <ShareCard ref={cardRef} results={results} />
      </div>

      <div className="results-actions">
        <button className="btn btn-ghost" onClick={onRestart}>
          <Icon name="restart" /> Retake assessment
        </button>
      </div>

      <div className={'toast' + (toast ? ' show' : '')}>
        <Icon name="check" size={16} /> {toast}
      </div>
    </div>
  )
}

function stageDescription(label) {
  switch (label) {
    case 'Traditional':
      return 'You rely largely on perimeter-based, static controls. The biggest gains will come from centralizing identity and gaining visibility into devices and data.'
    case 'Initial':
      return 'Foundational Zero Trust controls are emerging. Focus on enforcing them consistently and beginning to automate policy decisions.'
    case 'Advanced':
      return 'Zero Trust principles are well established across most pillars. Push toward real-time, risk-aware enforcement and tighter cross-pillar integration.'
    case 'Optimal':
      return 'You operate a mature Zero Trust architecture with automated, context-aware controls. Sustain it and close the remaining gaps between pillars.'
    case 'Leading':
      return 'You are operating at the leading edge — continuous, fully automated verification across every pillar. Focus on resilience, validation, and threat hunting.'
    default:
      return ''
  }
}
