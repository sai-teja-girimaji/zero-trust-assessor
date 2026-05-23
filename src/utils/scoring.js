import { PILLARS, QUESTIONS, STAGES, RECOMMENDATIONS } from '../data/questions'

/**
 * Resolve a numeric maturity score (1-5) to its stage descriptor.
 */
export function stageForScore(score) {
  const found = STAGES.find((s) => score >= s.min && score <= s.max)
  return found || STAGES[0]
}

/**
 * Compute per-pillar and overall scores from an answers map.
 *
 * @param {Record<string, number>} answers - keyed by question id -> value 1-5
 * @returns {{
 *   pillars: Array<{id,name,short,accent,score,stage,recommendation,answered}>,
 *   overall: number,
 *   overallStage: object,
 *   answeredCount: number,
 *   totalCount: number,
 *   complete: boolean
 * }}
 */
export function computeResults(answers) {
  const pillars = PILLARS.map((pillar) => {
    const pillarQuestions = QUESTIONS.filter((q) => q.pillar === pillar.id)
    const values = pillarQuestions
      .map((q) => answers[q.id])
      .filter((v) => typeof v === 'number')

    const answered = values.length === pillarQuestions.length
    const score = values.length
      ? values.reduce((a, b) => a + b, 0) / values.length
      : 0
    const stage = stageForScore(score || 1)
    const recommendation = RECOMMENDATIONS[pillar.id]?.[stage.label] || ''

    return {
      ...pillar,
      score: round1(score),
      rawScore: score,
      stage,
      recommendation,
      answered,
    }
  })

  const answeredCount = Object.values(answers).filter(
    (v) => typeof v === 'number'
  ).length
  const totalCount = QUESTIONS.length
  const complete = answeredCount === totalCount

  const overall =
    pillars.reduce((a, p) => a + p.rawScore, 0) / pillars.length

  return {
    pillars,
    overall: round1(overall),
    overallRaw: overall,
    overallStage: stageForScore(overall || 1),
    answeredCount,
    totalCount,
    complete,
  }
}

export function round1(n) {
  return Math.round(n * 10) / 10
}
