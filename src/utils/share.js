import { QUESTIONS } from '../data/questions'

// Answers are encoded into the URL hash as a compact 10-digit string, one digit
// per question in QUESTIONS order (0 = unanswered). This keeps result links
// short and dependency-free, and lets a shared link reproduce the radar exactly.

const PREFIX = '#r='

export function encodeAnswers(answers) {
  const digits = QUESTIONS.map((q) => {
    const v = answers[q.id]
    return typeof v === 'number' ? String(v) : '0'
  }).join('')
  return digits
}

export function decodeAnswers(code) {
  if (!code || code.length !== QUESTIONS.length) return null
  const answers = {}
  let any = false
  for (let i = 0; i < QUESTIONS.length; i++) {
    const d = Number(code[i])
    if (d >= 1 && d <= 5) {
      answers[QUESTIONS[i].id] = d
      any = true
    }
  }
  return any ? answers : null
}

export function buildShareUrl(answers) {
  const base = `${window.location.origin}${window.location.pathname}`
  return `${base}${PREFIX}${encodeAnswers(answers)}`
}

export function readAnswersFromUrl() {
  const hash = window.location.hash || ''
  if (!hash.startsWith(PREFIX)) return null
  return decodeAnswers(hash.slice(PREFIX.length))
}

export function clearUrlHash() {
  if (window.location.hash) {
    history.replaceState(
      null,
      '',
      window.location.pathname + window.location.search
    )
  }
}
