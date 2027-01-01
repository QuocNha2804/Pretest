import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { isSelectionCorrect } from '../data/exams'
import type { Exam, MistakeRecord, Question, UserAnswer } from '../types/quiz'
import { makeQuestionKey } from '../utils/storage'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  FlameIcon,
  GridIcon,
  InfoIcon,
  KeyboardIcon,
  TranslateIcon,
  XIcon,
} from './Icons'
import { QuestionNavigator } from './QuestionNavigator'

interface QuizViewProps {
  exam: Exam
  isPracticeMode: boolean
  answers: Record<number, UserAnswer>
  mistakes: Record<string, MistakeRecord>
  elapsedSeconds: number
  onAnswerUpdate: (question: Question, selectedIds: string[], isSubmitted: boolean, isCorrect: boolean) => void
  onFinish: () => void
  onBackHome: () => void
}

function formatTimer(totalSec: number): string {
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function handleCardMouseMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

function createRipple(e: MouseEvent<HTMLButtonElement>) {
  const btn = e.currentTarget
  const rect = btn.getBoundingClientRect()
  const size = Math.max(rect.width, rect.height)
  const span = document.createElement('span')
  span.className = 'ripple-wave'
  span.style.width = `${size}px`
  span.style.height = `${size}px`
  span.style.left = `${e.clientX - rect.left - size / 2}px`
  span.style.top = `${e.clientY - rect.top - size / 2}px`
  btn.appendChild(span)
  window.setTimeout(() => span.remove(), 600)
}

export function QuizView({
  exam,
  isPracticeMode,
  answers,
  mistakes,
  elapsedSeconds,
  onAnswerUpdate,
  onFinish,
  onBackHome,
}: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [globalTranslate, setGlobalTranslate] = useState(false)
  const [translatedIds, setTranslatedIds] = useState<Record<number, boolean>>({})
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [animKey, setAnimKey] = useState(0)

  const question = exam.questions[currentIndex]
  const total = exam.questions.length
  const answer = answers[question.id] ?? {
    selectedIds: [],
    isSubmitted: false,
    isCorrect: false,
  }

  const isTranslated =
    translatedIds[question.id] !== undefined
      ? translatedIds[question.id]
      : globalTranslate

  const mKey = question.mistakeKey ?? makeQuestionKey(question.sourceExamId ?? exam.id, question.id)
  const mistakeInfo = mistakes[mKey]

  const toggleThisQuestionTranslate = () => {
    setTranslatedIds((prev) => ({
      ...prev,
      [question.id]: !isTranslated,
    }))
  }

  const toggleGlobalTranslate = () => {
    const next = !globalTranslate
    setGlobalTranslate(next)
    setTranslatedIds({})
  }

  const goToQuestion = (idx: number) => {
    if (idx < 0 || idx >= total || idx === currentIndex) return
    setCurrentIndex(idx)
    setAnimKey((k) => k + 1)
  }

  // Keyboard shortcuts: Left / Right arrow to navigate, T to translate current question
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return
      }
      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => {
          if (prev < total - 1) {
            setAnimKey((k) => k + 1)
            return prev + 1
          }
          return prev
        })
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => {
          if (prev > 0) {
            setAnimKey((k) => k + 1)
            return prev - 1
          }
          return prev
        })
      } else if (e.key === 't' || e.key === 'T') {
        setTranslatedIds((prev) => {
          const current =
            prev[question.id] !== undefined ? prev[question.id] : globalTranslate
          return { ...prev, [question.id]: !current }
        })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [total, question.id, globalTranslate])

  const handleOptionClick = (optId: string, e: MouseEvent<HTMLButtonElement>) => {
    createRipple(e)
    if (answer.isSubmitted) return

    if (question.multiSelect) {
      const exists = answer.selectedIds.includes(optId)
      const nextSelected = exists
        ? answer.selectedIds.filter((id) => id !== optId)
        : [...answer.selectedIds, optId]
      onAnswerUpdate(question, nextSelected, false, false)
    } else {
      const selected = [optId]
      const correct = isSelectionCorrect(selected, question.correctIds)
      onAnswerUpdate(question, selected, true, correct)
    }
  }

  const handleCheckMulti = () => {
    if (answer.selectedIds.length === 0 || answer.isSubmitted) return
    const correct = isSelectionCorrect(answer.selectedIds, question.correctIds)
    onAnswerUpdate(question, answer.selectedIds, true, correct)
  }

  const answeredCount = exam.questions.filter((q) => answers[q.id]?.isSubmitted).length
  const progressRatio = total > 0 ? (answeredCount / total) * 100 : 0

  return (
    <div className="quiz-shell">
      {/* Sticky Ocean Topbar */}
      <header className="quiz-topbar">
        <div className="quiz-topbar-inner">
          <div className="topbar-left">
            <button
              type="button"
              className="btn-back"
              onClick={onBackHome}
              title="Quay về trang chủ"
            >
              <ArrowLeftIcon width={17} height={17} />
              <span>Trang chủ</span>
            </button>
            <div className="topbar-title-group">
              <div className="topbar-badge">
                {isPracticeMode ? 'ÔN CÂU HAY SAI' : exam.badge}
              </div>
              <h1 className="topbar-title">{exam.title}</h1>
            </div>
          </div>

          <div className="topbar-right">
            <div className="timer-pill" aria-label="Thời gian làm bài">
              <ClockIcon width={15} height={15} />
              <span>{formatTimer(elapsedSeconds)}</span>
            </div>

            <button
              type="button"
              className={`btn-translate-all ${globalTranslate ? 'is-active' : ''}`}
              onClick={toggleGlobalTranslate}
              title="Bật/tắt dịch tiếng Việt cho tất cả câu hỏi"
            >
              <TranslateIcon width={16} height={16} />
              <span className="hide-xs">{globalTranslate ? 'Ẩn dịch hết' : 'Dịch tất cả'}</span>
            </button>

            <button
              type="button"
              className="btn-mobile-nav"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Mở bảng số câu hỏi"
            >
              <GridIcon width={17} height={17} />
              <span>
                {answeredCount}/{total}
              </span>
            </button>
          </div>
        </div>

        {/* Hairline progress ribbon */}
        <div className="topbar-progress" aria-hidden="true">
          <div
            className="topbar-progress-fill"
            style={{ width: `${progressRatio}%` }}
          />
        </div>
      </header>

      {/* Main 2-column layout */}
      <div className="quiz-layout">
        <main className="quiz-stage">
          <section
            key={`${question.id}-${animKey}`}
            className="question-card"
            onMouseMove={handleCardMouseMove}
          >
            <div className="card-sheen" aria-hidden="true" />

            {/* Card Header */}
            <div className="qcard-header">
              <div className="qcard-badges">
                <span className="q-index-badge">
                  Câu {currentIndex + 1} / {total}
                </span>
                {question.sourceExamTitle && (
                  <span className="q-source-badge">{question.sourceExamTitle}</span>
                )}
                {question.originalNumber !== currentIndex + 1 && !question.sourceExamTitle && (
                  <span className="q-orig-badge">Đề gốc #{question.originalNumber}</span>
                )}
                {question.multiSelect && (
                  <span className="q-multi-badge">
                    Chọn {question.requiredCount ?? question.correctIds.length} đáp án
                  </span>
                )}
                {mistakeInfo && (
                  <span className="q-mistake-badge">
                    <FlameIcon width={13} height={13} />
                    <span>Hay sai ({mistakeInfo.wrongCount} lần)</span>
                  </span>
                )}
              </div>

              {/* Per-question Translate button */}
              <button
                type="button"
                className={`btn-translate-q ${isTranslated ? 'is-on' : ''}`}
                onClick={toggleThisQuestionTranslate}
                aria-pressed={isTranslated}
              >
                <TranslateIcon width={15} height={15} />
                <span>{isTranslated ? 'Ẩn dịch' : 'Dịch câu này'}</span>
              </button>
            </div>

            {/* Question Stem EN */}
            <div className="q-stem-en">{question.questionEn}</div>

            {/* Smooth animated Vietnamese translation */}
            <div className={`translate-accordion ${isTranslated ? 'is-open' : ''}`}>
              <div className="translate-accordion-inner">
                <p className="q-stem-vi">
                  <span className="vi-tag">Dịch:</span> {question.questionVi}
                </p>
              </div>
            </div>

            {/* Code Block 1 */}
            {question.code && (
              <div className="code-window">
                <div className="code-window-bar">
                  <span className="cw-dot cw-dot-1" />
                  <span className="cw-dot cw-dot-2" />
                  <span className="cw-dot cw-dot-3" />
                  <span className="cw-label">Code Snippet</span>
                </div>
                <pre className="code-pre">
                  <code>{question.code}</code>
                </pre>
              </div>
            )}

            {/* Question Stem Part 2 (if present, e.g. Student stream questions) */}
            {question.questionEnAfterCode && (
              <>
                <div className="q-stem-en q-stem-after">{question.questionEnAfterCode}</div>
                {question.questionViAfterCode && (
                  <div className={`translate-accordion ${isTranslated ? 'is-open' : ''}`}>
                    <div className="translate-accordion-inner">
                      <p className="q-stem-vi">
                        <span className="vi-tag">Dịch:</span> {question.questionViAfterCode}
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Code Block 2 */}
            {question.code2 && (
              <div className="code-window">
                <div className="code-window-bar">
                  <span className="cw-dot cw-dot-1" />
                  <span className="cw-dot cw-dot-2" />
                  <span className="cw-dot cw-dot-3" />
                  <span className="cw-label">Method</span>
                </div>
                <pre className="code-pre">
                  <code>{question.code2}</code>
                </pre>
              </div>
            )}

            {/* Options List */}
            <div className="options-list" role="group" aria-label="Các phương án trả lời">
              {question.options.map((opt) => {
                const isSelected = answer.selectedIds.includes(opt.id)
                const isCorrectOpt = question.correctIds.includes(opt.id)

                let stateClass = ''
                if (answer.isSubmitted) {
                  if (isCorrectOpt && isSelected) stateClass = 'opt-correct'
                  else if (isCorrectOpt && !isSelected) stateClass = 'opt-missed-correct'
                  else if (!isCorrectOpt && isSelected) stateClass = 'opt-wrong'
                  else stateClass = 'opt-dim'
                } else if (isSelected) {
                  stateClass = 'opt-selected'
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`option-btn ${stateClass}`}
                    onClick={(e) => handleOptionClick(opt.id, e)}
                    disabled={answer.isSubmitted}
                    aria-pressed={isSelected}
                  >
                    <span className="opt-key">{opt.id.toUpperCase()}</span>
                    <span className="opt-body">
                      <span className="opt-text-en">{opt.textEn}</span>
                      <span className={`translate-accordion opt-vi-wrap ${isTranslated ? 'is-open' : ''}`}>
                        <span className="translate-accordion-inner">
                          <span className="opt-text-vi">→ {opt.textVi}</span>
                        </span>
                      </span>
                    </span>
                    <span className="opt-status-icon" aria-hidden="true">
                      {answer.isSubmitted && isCorrectOpt && <CheckIcon width={18} height={18} />}
                      {answer.isSubmitted && !isCorrectOpt && isSelected && <XIcon width={18} height={18} />}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Multi-select submit button */}
            {question.multiSelect && !answer.isSubmitted && (
              <div className="multi-submit-row">
                <span className="multi-hint">
                  Đã chọn <strong>{answer.selectedIds.length}</strong> phương án
                  {question.requiredCount ? ` (yêu cầu ${question.requiredCount})` : ''}
                </span>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleCheckMulti}
                  disabled={answer.selectedIds.length === 0}
                >
                  <CheckIcon width={16} height={16} />
                  <span>Kiểm tra đáp án</span>
                </button>
              </div>
            )}

            {/* Instant Feedback Banner */}
            {answer.isSubmitted && (
              <div
                className={`feedback-banner ${answer.isCorrect ? 'feedback-correct' : 'feedback-wrong'}`}
                role="status"
                aria-live="polite"
              >
                <div className="feedback-head">
                  {answer.isCorrect ? (
                    <>
                      <CheckIcon width={18} height={18} />
                      <strong>Chính xác! Làm tốt lắm.</strong>
                    </>
                  ) : (
                    <>
                      <XIcon width={18} height={18} />
                      <strong>
                        Chưa đúng — Đáp án đúng là:{' '}
                        {question.correctIds.map((id) => id.toUpperCase()).join(', ')}
                      </strong>
                    </>
                  )}
                </div>

                {!answer.isCorrect && (
                  <p className="feedback-sub">
                    Câu hỏi này đã được tự động lưu vào <strong>Kho Câu Hay Sai</strong> trong{' '}
                    <code>localStorage</code> để bạn ôn luyện lại.
                  </p>
                )}

                {answer.isCorrect && isPracticeMode && mistakeInfo && (
                  <p className="feedback-sub">
                    Tiến độ làm chủ: <strong>{mistakeInfo.correctStreak}/2</strong> lần đúng liên tiếp
                    (đủ 2 lần sẽ tự xóa khỏi kho câu hay sai).
                  </p>
                )}

                {question.note && (
                  <div className="feedback-note">
                    <InfoIcon width={16} height={16} />
                    <span>{question.note}</span>
                  </div>
                )}
              </div>
            )}

            {/* Bottom Prev / Next bar */}
            <div className="qcard-footer">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => goToQuestion(currentIndex - 1)}
                disabled={currentIndex === 0}
              >
                <ArrowLeftIcon width={16} height={16} />
                <span>Câu trước</span>
              </button>

              <span className="keyboard-hint hide-sm">
                <KeyboardIcon width={15} height={15} />
                <span>← → chuyển câu · T dịch nhanh</span>
              </span>

              {currentIndex < total - 1 ? (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => goToQuestion(currentIndex + 1)}
                >
                  <span>Câu tiếp</span>
                  <ArrowRightIcon width={16} height={16} />
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-primary btn-ocean-pulse"
                  onClick={onFinish}
                >
                  <CheckIcon width={16} height={16} />
                  <span>Xem kết quả</span>
                </button>
              )}
            </div>
          </section>
        </main>

        {/* Right-side Question Navigator */}
        <QuestionNavigator
          questions={exam.questions}
          examId={exam.id}
          currentIndex={currentIndex}
          answers={answers}
          mistakes={mistakes}
          onJumpTo={goToQuestion}
          onFinish={onFinish}
          isOpenMobile={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />
      </div>
    </div>
  )
}
