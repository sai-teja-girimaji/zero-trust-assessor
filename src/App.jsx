import { useState, useMemo, useCallback } from 'react'
import Landing from './components/Landing'
import Assessment from './components/Assessment'
import Results from './components/Results'
import { ShieldIcon } from './components/Icons'
import { computeResults } from './utils/scoring'
import { readAnswersFromUrl, clearUrlHash } from './utils/share'
import { QUESTIONS } from './data/questions'

export default function App() {
  // If a shared result link was opened, hydrate answers and jump to results.
  const shared = useMemo(() => readAnswersFromUrl(), [])
  const [answers, setAnswers] = useState(shared || {})
  const [view, setView] = useState(shared ? 'results' : 'landing') // landing | assessment | results

  const setAnswer = useCallback((id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }))
  }, [])

  const results = useMemo(() => computeResults(answers), [answers])

  const start = () => {
    setView('assessment')
  }

  const complete = () => {
    // require all questions answered before showing results
    const allAnswered = QUESTIONS.every((q) => answers[q.id] != null)
    if (allAnswered) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      setView('results')
    }
  }

  const restart = () => {
    setAnswers({})
    clearUrlHash()
    setView('landing')
  }

  return (
    <>
      <div className="app-bg" />
      <div className="app-grid" />

      <div className="shell">
        <header className="topbar">
          <div
            className="brand"
            onClick={restart}
            style={{ cursor: 'pointer' }}
            title="Back to start"
          >
            <span className="logo">
              <ShieldIcon size={22} />
            </span>
            <div>
              <div className="name">Zero Trust Maturity Assessor</div>
              <div className="sub">ztmm · 5 pillars · 10 controls</div>
            </div>
          </div>
          <div className="framework-tag">CISA ZTMM v2.0 · Identity · Device · Network · App · Data</div>
        </header>

        <main>
          {view === 'landing' && <Landing onStart={start} />}
          {view === 'assessment' && (
            <Assessment
              answers={answers}
              setAnswer={setAnswer}
              onComplete={complete}
              onBack={() => setView('landing')}
            />
          )}
          {view === 'results' && (
            <Results results={results} answers={answers} onRestart={restart} />
          )}
        </main>

        <footer className="site-foot">
          <div>
            Pillars &amp; maturity stages aligned with the{' '}
            <a
              href="https://www.cisa.gov/zero-trust-maturity-model"
              target="_blank"
              rel="noreferrer"
            >
              CISA Zero Trust Maturity Model v2.0
            </a>
            .
          </div>
          <div style={{ marginTop: 6 }}>
            This is a self-assessment guide, not a compliance audit. All scoring happens in your browser.
          </div>
        </footer>
      </div>
    </>
  )
}
