import { useCallback, useEffect, useState } from 'react'
import { HomeView } from './components/HomeView'
import { QuizView } from './components/QuizView'
import { ResultView } from './components/ResultView'
import { EXAMS, findQuestionByKey } from './data/exams'
import type {
  AppView,
  Exam,
  ExamBestRecord,
  MistakeRecord,
  Question,
  UserAnswer,
} from './types/quiz'
import {
  clearAllMistakes,
  loadHistory,
  loadMistakes,
  recordPracticeCorrect,
  recordWrongAnswer,
  removeMistake,
  saveExamAttempt,
} from './utils/storage'
import './styles/ocean.css'

export function App() {
  const [view, setView] = useState<AppView>('home')
  const [activeExam, setActiveExam] = useState<Exam | null>(null)
  const [isPracticeMode, setIsPracticeMode] = useState(false)
  const [answers, setAnswers] = useState<Record<number, UserAnswer>>({})
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [mistakes, setMistakes] = useState<Record<string, MistakeRecord>>(() => loadMistakes())
  const [history, setHistory] = useState<Record<string, ExamBestRecord>>(() => loadHistory())

  // Ambient cursor spotlight across the page
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`)
      document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  // Timer ticks only during active quiz
  useEffect(() => {
    if (view !== 'quiz') return
    const timer = window.setInterval(() => {
      setElapsedSeconds((sec) => sec + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [view])

  const startExam = useCallback((exam: Exam) => {
    setActiveExam(exam)
    setIsPracticeMode(false)
    setAnswers({})
    setElapsedSeconds(0)
    setView('quiz')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const startMistakePractice = useCallback(() => {
    const list = Object.values(loadMistakes()).sort(
      (a, b) => b.wrongCount - a.wrongCount || b.lastWrongAt - a.lastWrongAt,
    )
    const builtQuestions: Question[] = []
    let seqId = 1
    for (const item of list) {
      const found = findQuestionByKey(item.key)
      if (!found) continue
      builtQuestions.push({
        ...found.question,
        id: seqId++,
        sourceExamId: found.exam.id,
        sourceExamTitle: `${found.exam.badge} · Câu gốc #${found.question.originalNumber}`,
        mistakeKey: item.key,
      })
    }
    if (builtQuestions.length === 0) return

    const practiceExam: Exam = {
      id: 'practice-mistakes',
      title: 'Ôn luyện Câu Hay Sai',
      subtitle: `${builtQuestions.length} câu cần ôn lại`,
      badge: 'ÔN LUYỆN',
      description: 'Tập hợp tất cả các câu hỏi bạn đã từng chọn sai từ localStorage.',
      questions: builtQuestions,
    }
    setActiveExam(practiceExam)
    setIsPracticeMode(true)
    setAnswers({})
    setElapsedSeconds(0)
    setView('quiz')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleAnswerUpdate = useCallback(
    (
      question: Question,
      selectedIds: string[],
      isSubmitted: boolean,
      isCorrect: boolean,
    ) => {
      setAnswers((prev) => ({
        ...prev,
        [question.id]: { selectedIds, isSubmitted, isCorrect },
      }))

      if (!isSubmitted || !activeExam) return

      const sourceExamId = question.sourceExamId ?? activeExam.id
      const sourceExamTitle = question.sourceExamTitle ?? activeExam.title

      if (!isCorrect) {
        // Parse original question id if practicing from mistake bank
        const origKey = question.mistakeKey
        const origQId = origKey
          ? Number(origKey.split('::')[1] ?? question.id)
          : question.id
        const origExamObj = EXAMS.find((ex) => ex.id === sourceExamId)
        setMistakes(
          recordWrongAnswer(
            sourceExamId,
            origExamObj ? origExamObj.title : sourceExamTitle,
            origQId,
          ),
        )
      } else if (isPracticeMode && question.mistakeKey) {
        setMistakes(recordPracticeCorrect(question.mistakeKey))
      }
    },
    [activeExam, isPracticeMode],
  )

  const handleFinish = useCallback(() => {
    if (!activeExam) return
    if (!isPracticeMode) {
      let score = 0
      for (const q of activeExam.questions) {
        const a = answers[q.id]
        if (a?.isSubmitted && a.isCorrect) score++
      }
      setHistory(saveExamAttempt(activeExam.id, score, activeExam.questions.length))
    }
    setView('result')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activeExam, answers, isPracticeMode])

  const handleRetry = useCallback(() => {
    if (!activeExam) return
    if (isPracticeMode) {
      startMistakePractice()
    } else {
      startExam(activeExam)
    }
  }, [activeExam, isPracticeMode, startExam, startMistakePractice])

  const handlePracticeWrongNow = useCallback(() => {
    if (!activeExam) return
    const wrongQuestions: Question[] = []
    let seqId = 1
    for (const q of activeExam.questions) {
      const a = answers[q.id]
      if (!a?.isSubmitted || !a.isCorrect) {
        wrongQuestions.push({
          ...q,
          id: seqId++,
          sourceExamId: q.sourceExamId ?? activeExam.id,
          sourceExamTitle:
            q.sourceExamTitle ?? `${activeExam.badge} · Câu #${q.originalNumber}`,
          mistakeKey: q.mistakeKey ?? `${q.sourceExamId ?? activeExam.id}::${q.id}`,
        })
      }
    }
    if (wrongQuestions.length === 0) return

    const wrongSetExam: Exam = {
      id: `${activeExam.id}-wrong-review`,
      title: `Ôn câu sai — ${activeExam.badge}`,
      subtitle: `${wrongQuestions.length} câu cần làm lại`,
      badge: 'ÔN CÂU SAI',
      description: 'Tập trung luyện lại những câu bạn vừa chọn sai hoặc bỏ qua.',
      questions: wrongQuestions,
    }
    setActiveExam(wrongSetExam)
    setIsPracticeMode(true)
    setAnswers({})
    setElapsedSeconds(0)
    setView('quiz')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activeExam, answers])

  const handleBackHome = useCallback(() => {
    setMistakes(loadMistakes())
    setHistory(loadHistory())
    setView('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div className="app-root">
      <div className="cursor-ambient-glow" aria-hidden="true" />
      <div className="ocean-bg-dots" aria-hidden="true" />

      {view === 'home' && (
        <HomeView
          exams={EXAMS}
          mistakes={mistakes}
          history={history}
          onStartExam={startExam}
          onStartMistakePractice={startMistakePractice}
          onRemoveMistake={(key) => setMistakes(removeMistake(key))}
          onClearMistakes={() => setMistakes(clearAllMistakes())}
        />
      )}

      {view === 'quiz' && activeExam && (
        <QuizView
          exam={activeExam}
          isPracticeMode={isPracticeMode}
          answers={answers}
          mistakes={mistakes}
          elapsedSeconds={elapsedSeconds}
          onAnswerUpdate={handleAnswerUpdate}
          onFinish={handleFinish}
          onBackHome={handleBackHome}
        />
      )}

      {view === 'result' && activeExam && (
        <ResultView
          exam={activeExam}
          isPracticeMode={isPracticeMode}
          answers={answers}
          elapsedSeconds={elapsedSeconds}
          onRetry={handleRetry}
          onPracticeWrongNow={handlePracticeWrongNow}
          onBackHome={handleBackHome}
        />
      )}
    </div>
  )
}

export default App
