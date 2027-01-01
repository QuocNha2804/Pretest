import type { MistakeRecord, Question, UserAnswer } from '../types/quiz'
import { makeQuestionKey } from '../utils/storage'
import { CheckIcon, XIcon } from './Icons'

interface QuestionNavigatorProps {
  questions: Question[]
  examId: string
  currentIndex: number
  answers: Record<number, UserAnswer>
  mistakes: Record<string, MistakeRecord>
  onJumpTo: (index: number) => void
  onFinish: () => void
  isOpenMobile?: boolean
  onCloseMobile?: () => void
}

export function QuestionNavigator({
  questions,
  examId,
  currentIndex,
  answers,
  mistakes,
  onJumpTo,
  onFinish,
  isOpenMobile = false,
  onCloseMobile,
}: QuestionNavigatorProps) {
  const total = questions.length
  let correctCount = 0
  let wrongCount = 0
  for (const q of questions) {
    const ans = answers[q.id]
    if (ans?.isSubmitted) {
      if (ans.isCorrect) correctCount++
      else wrongCount++
    }
  }
  const answeredCount = correctCount + wrongCount
  const remainingCount = total - answeredCount
  const progressPct = total > 0 ? Math.round((answeredCount / total) * 100) : 0

  return (
    <>
      {isOpenMobile && (
        <div
          className="nav-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`navigator-panel ${isOpenMobile ? 'is-open' : ''}`}
        aria-label="Bảng số câu hỏi"
      >
        <div className="navigator-header">
          <div>
            <h2 className="navigator-title">Danh sách câu hỏi</h2>
            <p className="navigator-sub">
              Đã làm <strong>{answeredCount}</strong> / {total} câu ({progressPct}%)
            </p>
          </div>
          {onCloseMobile && (
            <button
              type="button"
              className="nav-close-btn"
              onClick={onCloseMobile}
              aria-label="Đóng bảng câu hỏi"
            >
              <XIcon width={18} height={18} />
            </button>
          )}
        </div>

        {/* Live progress bar */}
        <div className="nav-progress-track" aria-hidden="true">
          <div
            className="nav-progress-fill"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Compact counters */}
        <div className="nav-counters">
          <div className="nav-counter nav-counter-correct">
            <span className="nav-counter-num">{correctCount}</span>
            <span className="nav-counter-lbl">Đúng</span>
          </div>
          <div className="nav-counter nav-counter-wrong">
            <span className="nav-counter-num">{wrongCount}</span>
            <span className="nav-counter-lbl">Sai</span>
          </div>
          <div className="nav-counter nav-counter-left">
            <span className="nav-counter-num">{remainingCount}</span>
            <span className="nav-counter-lbl">Còn lại</span>
          </div>
        </div>

        {/* Legend */}
        <div className="nav-legend">
          <span className="legend-item">
            <i className="legend-dot dot-current" /> Đang làm
          </span>
          <span className="legend-item">
            <i className="legend-dot dot-correct" /> Đúng
          </span>
          <span className="legend-item">
            <i className="legend-dot dot-wrong" /> Sai
          </span>
          <span className="legend-item">
            <i className="legend-dot dot-idle" /> Chưa làm
          </span>
          <span className="legend-item">
            <i className="legend-dot dot-mistake" /> Hay sai
          </span>
        </div>

        {/* Question number grid */}
        <div className="nav-grid" role="list">
          {questions.map((q, idx) => {
            const ans = answers[q.id]
            const isCurrent = idx === currentIndex
            const mKey = q.mistakeKey ?? makeQuestionKey(q.sourceExamId ?? examId, q.id)
            const isFrequentMistake = Boolean(mistakes[mKey])

            let stateClass = 'qnode-idle'
            if (ans?.isSubmitted) {
              stateClass = ans.isCorrect ? 'qnode-correct' : 'qnode-wrong'
            } else if (ans && ans.selectedIds.length > 0) {
              stateClass = 'qnode-selecting'
            }

            return (
              <button
                key={q.id}
                type="button"
                className={`qnode ${stateClass} ${isCurrent ? 'qnode-current' : ''}`}
                onClick={() => {
                  onJumpTo(idx)
                  onCloseMobile?.()
                }}
                title={`Câu ${idx + 1}${q.originalNumber !== idx + 1 ? ` (Đề gốc #${q.originalNumber})` : ''}${isFrequentMistake ? ' · Câu hay sai' : ''}`}
                aria-label={`Chuyển đến câu ${idx + 1}`}
                aria-current={isCurrent ? 'step' : undefined}
              >
                <span>{idx + 1}</span>
                {isFrequentMistake && (
                  <span className="qnode-mistake-dot" aria-hidden="true" />
                )}
              </button>
            )
          })}
        </div>

        {/* Finish CTA */}
        <div className="navigator-footer">
          <button
            type="button"
            className="btn-primary btn-full"
            onClick={onFinish}
          >
            <CheckIcon width={17} height={17} />
            <span>Nộp bài &amp; Xem kết quả</span>
          </button>
        </div>
      </aside>
    </>
  )
}
