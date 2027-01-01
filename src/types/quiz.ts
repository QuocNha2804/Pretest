export interface QuizOption {
  id: string
  textEn: string
  textVi: string
}

export interface Question {
  id: number
  originalNumber: number
  questionEn: string
  questionVi: string
  code?: string
  questionEnAfterCode?: string
  questionViAfterCode?: string
  code2?: string
  options: QuizOption[]
  correctIds: string[]
  multiSelect?: boolean
  requiredCount?: number
  note?: string
  noteEn?: string
  sourceExamId?: string
  sourceExamTitle?: string
  mistakeKey?: string
}

export interface Exam {
  id: string
  title: string
  subtitle: string
  badge: string
  description: string
  questions: Question[]
}

export interface UserAnswer {
  selectedIds: string[]
  isSubmitted: boolean
  isCorrect: boolean
}

export interface MistakeRecord {
  key: string
  examId: string
  examTitle: string
  questionId: number
  wrongCount: number
  correctStreak: number
  lastWrongAt: number
}

export interface ExamBestRecord {
  bestScore: number
  total: number
  attempts: number
  lastAttemptAt: number
}

export type ReviewFilter = 'all' | 'wrong' | 'correct'
export type AppView = 'home' | 'quiz' | 'result'
