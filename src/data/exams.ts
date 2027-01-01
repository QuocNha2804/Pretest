import type { Exam, Question } from '../types/quiz'
import { makeQuestionKey } from '../utils/storage'
import { EXAM_1 } from './exam1'
import { EXAM_2 } from './exam2'
import { EXAM_3 } from './exam3'
import { EXAM_4 } from './exam4'

export const EXAMS: Exam[] = [EXAM_1, EXAM_2, EXAM_3, EXAM_4]

export const TOTAL_QUESTIONS = EXAMS.reduce((sum, exam) => sum + exam.questions.length, 0)

export function findQuestionByKey(
  key: string,
): { exam: Exam; question: Question } | null {
  for (const exam of EXAMS) {
    for (const question of exam.questions) {
      if (makeQuestionKey(exam.id, question.id) === key) {
        return { exam, question }
      }
    }
  }
  return null
}

export function isSelectionCorrect(selectedIds: string[], correctIds: string[]): boolean {
  if (selectedIds.length !== correctIds.length) return false
  const sortedA = [...selectedIds].sort()
  const sortedB = [...correctIds].sort()
  return sortedA.every((val, idx) => val === sortedB[idx])
}
