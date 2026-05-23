import { useState, useEffect } from 'react'
import { QUESTIONS, PILLARS } from '../data/questions'
import { Icon, PillarIcon } from './Icons'

export default function Assessment({ answers, setAnswer, onComplete, onBack }) {
  const [index, setIndex] = useState(() => {
    // resume at first unanswered question
    const firstUnanswered = QUESTIONS.findIndex((q) => answers[q.id] == null)
    return firstUnanswered === -1 ? 0 : firstUnanswered
  })

  const q = QUESTIONS[index]
  const pillar = PILLARS.find((p) => p.id === q.pillar)
  const selected = answers[q.id]
  const total = QUESTIONS.length
  const answeredCount = Object.values(answers).filter((v) => typeof v === 'number').length
  const progress = (answeredCount / total) * 100
  const isLast = index === total - 1

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [index])

  const choose = (value) => {
    setAnswer(q.id, value)
    // brief pause so the selection registers visually, then advance
    setTimeout(() => {
      if (!isLast) {
        setIndex((i) => Math.min(i + 1, total - 1))
        return
      }
      // On the last question, finish only when every question now has an answer
      // (treat the current question as answered via this selection).
      const willBeComplete = QUESTIONS.every(
        (qq) => qq.id === q.id || answers[qq.id] != null
      )
      if (willBeComplete) onComplete()
      else {
        // jump back to the first remaining gap
        const gap = QUESTIONS.findIndex(
          (qq) => qq.id !== q.id && answers[qq.id] == null
        )
        if (gap !== -1) setIndex(gap)
      }
    }, 220)
  }

  const goPrev = () => {
    if (index === 0) onBack()
    else setIndex((i) => i - 1)
  }
  const goNext = () => {
    if (isLast) onComplete()
    else setIndex((i) => Math.min(i + 1, total - 1))
  }

  return (
    <div className="assessment">
      <div className="progress-head">
        <div className="step">
          Question <b>{String(index + 1).padStart(2, '0')}</b> / {total}
        </div>
        <div className="pillar-now" style={{ color: pillar.accent }}>
          {pillar.name} pillar
        </div>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="progress-dots">
        {QUESTIONS.map((qq, i) => (
          <div
            key={qq.id}
            className={
              'pdot' +
              (answers[qq.id] != null ? ' done' : '') +
              (i === index ? ' active' : '')
            }
          />
        ))}
      </div>

      <div className="question-card panel" key={q.id}>
        <div className="qcontext" style={{ color: pillar.accent }}>
          <span className="pip" style={{ background: pillar.accent }} />
          {q.context}
        </div>
        <h2>{q.prompt}</h2>

        <div className="options" role="radiogroup" aria-label={q.prompt}>
          {q.options.map((opt) => (
            <button
              key={opt.value}
              className={'option' + (selected === opt.value ? ' selected' : '')}
              onClick={() => choose(opt.value)}
              role="radio"
              aria-checked={selected === opt.value}
            >
              <span className="lvl">{opt.value}</span>
              <span className="otext">{opt.label}</span>
              {selected === opt.value && (
                <span style={{ color: 'var(--accent)', display: 'flex' }}>
                  <Icon name="check" size={18} />
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="nav-row">
        <button className="btn btn-ghost" onClick={goPrev}>
          <Icon name="arrow-left" />
          {index === 0 ? 'Back' : 'Previous'}
        </button>
        <span className="hint">
          {selected == null ? 'Select the level that best fits today' : 'Pick an answer or continue'}
        </span>
        <button
          className="btn btn-primary"
          onClick={goNext}
          disabled={selected == null}
        >
          {isLast ? 'See results' : 'Next'}
          <Icon name="arrow-right" />
        </button>
      </div>
    </div>
  )
}
