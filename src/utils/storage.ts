import type { ExamBestRecord, MistakeRecord } from '../types/quiz'

const MISTAKES_KEY = 'pretest_ocean_mistakes_v1'
const HISTORY_KEY = 'pretest_ocean_history_v1'

export function makeQuestionKey(examId: string, questionId: number): string {
  return `${examId}::${questionId}`
}

export function loadMistakes(): Record<string, MistakeRecord> {
  try {
    const raw = window.localStorage.getItem(MISTAKES_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, MistakeRecord>
    }
    return {}
  } catch {
    return {}
  }
}

function saveMistakes(data: Record<string, MistakeRecord>): void {
  try {
    window.localStorage.setItem(MISTAKES_KEY, JSON.stringify(data))
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

export function recordWrongAnswer(
  examId: string,
  examTitle: string,
  questionId: number,
): Record<string, MistakeRecord> {
  const current = loadMistakes()
  const key = makeQuestionKey(examId, questionId)
  const existing = current[key]
  current[key] = {
    key,
    examId,
    examTitle,
    questionId,
    wrongCount: existing ? existing.wrongCount + 1 : 1,
    correctStreak: 0,
    lastWrongAt: Date.now(),
  }
  saveMistakes(current)
  return { ...current }
}

export function recordPracticeCorrect(key: string): Record<string, MistakeRecord> {
  const current = loadMistakes()
  const existing = current[key]
  if (!existing) return current

  const nextStreak = existing.correctStreak + 1
  if (nextStreak >= 2) {
    delete current[key]
  } else {
    current[key] = {
      ...existing,
      correctStreak: nextStreak,
    }
  }
  saveMistakes(current)
  return { ...current }
}

export function removeMistake(key: string): Record<string, MistakeRecord> {
  const current = loadMistakes()
  if (key in current) {
    delete current[key]
    saveMistakes(current)
  }
  return { ...current }
}

export function clearAllMistakes(): Record<string, MistakeRecord> {
  try {
    window.localStorage.removeItem(MISTAKES_KEY)
  } catch {
    // Ignore errors
  }
  return {}
}

export function loadHistory(): Record<string, ExamBestRecord> {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, ExamBestRecord>
    }
    return {}
  } catch {
    return {}
  }
}

export function saveExamAttempt(
  examId: string,
  score: number,
  total: number,
): Record<string, ExamBestRecord> {
  const current = loadHistory()
  const existing = current[examId]
  const prevRatio = existing && existing.total > 0 ? existing.bestScore / existing.total : -1
  const nextRatio = total > 0 ? score / total : 0

  const useNext = !existing || nextRatio >= prevRatio

  current[examId] = {
    bestScore: useNext ? score : existing.bestScore,
    total: useNext ? total : existing.total,
    attempts: existing ? existing.attempts + 1 : 1,
    lastAttemptAt: Date.now(),
  }

  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(current))
  } catch {
    // Ignore errors
  }
  return { ...current }
}
