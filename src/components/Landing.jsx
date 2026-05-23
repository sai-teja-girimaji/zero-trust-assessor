import { PILLARS } from '../data/questions'
import { PillarIcon, Icon } from './Icons'

export default function Landing({ onStart }) {
  return (
    <div className="landing">
      <span className="badge">
        <span className="dot" />
        Aligned with the CISA Zero Trust Maturity Model v2.0
      </span>

      <h1>
        How mature is your <span className="grad">Zero Trust</span> architecture?
      </h1>

      <p className="lede">
        Answer ten questions across the five Zero Trust pillars and get an instant,
        evidence-based maturity score — complete with a radar breakdown, prioritized
        next steps, and a shareable summary card.
      </p>

      <div className="cta-row">
        <button className="btn btn-primary" onClick={onStart}>
          Start assessment
          <Icon name="arrow-right" />
        </button>
        <a className="btn btn-ghost" href="#how" onClick={(e) => { e.preventDefault(); document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' }) }}>
          How scoring works
        </a>
      </div>

      <div className="meta-row">
        <span><Icon name="clock" size={15} /> ~3 minutes</span>
        <span><Icon name="layers" size={15} /> 5 pillars · 10 questions</span>
        <span><Icon name="lock" size={15} /> 100% local · nothing is sent anywhere</span>
      </div>

      <div className="pillar-strip">
        {PILLARS.map((p, i) => (
          <div
            className="pcard panel"
            key={p.id}
            style={{ animationDelay: `${0.1 + i * 0.07}s` }}
          >
            <div
              className="picon"
              style={{ color: p.accent, background: `${p.accent}14`, borderColor: `${p.accent}33` }}
            >
              <PillarIcon name={p.icon} size={20} />
            </div>
            <div className="pname">{p.name}</div>
            <div className="pblurb">{p.blurb}</div>
          </div>
        ))}
      </div>

      <div id="how" style={{ marginTop: 64 }}>
        <HowItWorks />
      </div>
    </div>
  )
}

function HowItWorks() {
  const steps = [
    {
      n: '01',
      t: 'Answer by maturity level',
      d: 'Each question maps your current practice to a level from 1 (Traditional) to 5 (Leading), mirroring the CISA ZTMM stages.',
    },
    {
      n: '02',
      t: 'Score each pillar 1–5',
      d: 'Pillar scores are the average of their two questions; your overall score is the mean across all five pillars.',
    },
    {
      n: '03',
      t: 'Get a prioritized roadmap',
      d: 'See where you stand on a radar chart, read stage-specific recommendations, and export a card to share with your team.',
    },
  ]
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 14,
        textAlign: 'left',
      }}
    >
      {steps.map((s) => (
        <div className="panel" key={s.n} style={{ padding: 22 }}>
          <div className="mono" style={{ color: 'var(--accent)', fontWeight: 700, fontSize: 13, letterSpacing: '0.1em' }}>
            {s.n}
          </div>
          <div style={{ fontWeight: 700, fontSize: 16, marginTop: 10 }}>{s.t}</div>
          <p style={{ color: 'var(--text-dim)', fontSize: 13.5, marginTop: 6, lineHeight: 1.55 }}>
            {s.d}
          </p>
        </div>
      ))}
    </div>
  )
}
