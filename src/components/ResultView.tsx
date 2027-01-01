import { useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import type { Exam, ReviewFilter, UserAnswer } from '../types/quiz'
import {
  ArrowLeftIcon,
  CheckIcon,
  ClockIcon,
  FilterIcon,
  FlameIcon,
  InfoIcon,
  RotateIcon,
  TranslateIcon,
  TrophyIcon,
  XIcon,
} from './Icons'

interface ResultViewProps {
  exam: Exam
  isPracticeMode: boolean
  answers: Record<number, UserAnswer>
  elapsedSeconds: number
  onRetry: () => void
  onPracticeWrongNow: () => void
  onBackHome: () => void
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  if (m === 0) return `${s} giây`
  return `${m} phút ${String(s).padStart(2, '0')} giây`
}

const CONFETTI_ITEMS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${5 + ((i * 5.2) % 90)}%`,
  delay: `${(i * 0.14) % 1.4}s`,
  duration: `${2.4 + (i % 4) * 0.35}s`,
  color: ['#0E6BA8', '#1D8FE1', '#38BDF8', '#10B981', '#F59E0B', '#60A5FA'][i % 6],
}))

export function ResultView({
  exam,
  isPracticeMode,
  answers,
  elapsedSeconds,
  onRetry,
  onPracticeWrongNow,
  onBackHome,
}: ResultViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all')
  const [translatedIds, setTranslatedIds] = useState<Record<number, boolean>>({})
  const [globalTranslate, setGlobalTranslate] = useState(false)

  const stats = useMemo(() => {
    let correct = 0
    let wrong = 0
    let skipped = 0
    for (const q of exam.questions) {
      const a = answers[q.id]
      if (!a?.isSubmitted) skipped++
      else if (a.isCorrect) correct++
      else wrong++
    }
    const total = exam.questions.length
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0
    return { correct, wrong, skipped, total, pct }
  }, [exam.questions, answers])

  const filteredQuestions = useMemo(() => {
    return exam.questions
      .map((q, idx) => ({ q, idx, ans: answers[q.id] }))
      .filter(({ ans }) => {
        if (filter === 'all') return true
        if (filter === 'correct') return Boolean(ans?.isSubmitted && ans.isCorrect)
        return Boolean(!ans?.isSubmitted || !ans.isCorrect)
      })
  }, [exam.questions, answers, filter])

  const radius = 56
  const circumference = 2 * Math.PI * radius
  const strokeOffset = circumference - (stats.pct / 100) * circumference

  const verdict =
    stats.pct >= 85
      ? 'Xuất sắc! Bạn đã nắm rất vững bộ đề này.'
      : stats.pct >= 70
        ? 'Làm tốt lắm! Ôn thêm vài câu sai là đạt điểm tối đa.'
        : stats.pct >= 50
          ? 'Khá ổn rồi — hãy luyện lại các câu sai trong Kho Câu Hay Sai nhé.'
          : 'Đừng nản nhé! Xem lại giải thích và thử sức thêm lần nữa.'

  return (
    <div className="result-wrapper">
      {/* Ocean Result Hero */}
      <header className="result-hero">
        {stats.pct >= 70 && (
          <div className="confetti-layer" aria-hidden="true">
            {CONFETTI_ITEMS.map((item) => (
              <span
                key={item.id}
                className="confetti-piece"
                style={{
                  left: item.left,
                  backgroundColor: item.color,
                  animationDelay: item.delay,
                  animationDuration: item.duration,
                }}
              />
            ))}
          </div>
        )}

        <div className="result-hero-inner">
          <div className="result-ring-wrap">
            <svg className="score-ring" viewBox="0 0 140 140" aria-hidden="true">
              <circle className="score-ring-bg" cx="70" cy="70" r={radius} />
              <circle
                className="score-ring-fill"
                cx="70"
                cy="70"
                r={radius}
                style={
                  {
                    '--circumference': circumference,
                    '--offset': strokeOffset,
                  } as CSSProperties
                }
              />
            </svg>
            <div className="score-ring-center">
              <span className="score-pct">{stats.pct}%</span>
              <span className="score-frac">
                {stats.correct}/{stats.total}
              </span>
            </div>
          </div>

          <div className="result-summary-text">
            <div className="result-badge">
              <TrophyIcon width={15} height={15} />
              <span>{isPracticeMode ? 'Hoàn thành ôn luyện' : `Hoàn thành ${exam.badge}`}</span>
            </div>
            <h1 className="result-title">{exam.title}</h1>
            <p className="result-verdict">{verdict}</p>

            <div className="result-stat-row">
              <span className="rstat rstat-correct">
                <CheckIcon width={15} height={15} /> {stats.correct} Đúng
              </span>
              <span className="rstat rstat-wrong">
                <XIcon width={15} height={15} /> {stats.wrong} Sai
              </span>
              {stats.skipped > 0 && (
                <span className="rstat rstat-skip">{stats.skipped} Chưa làm</span>
              )}
              <span className="rstat rstat-time">
                <ClockIcon width={15} height={15} /> {formatDuration(elapsedSeconds)}
              </span>
            </div>

            <div className="result-actions">
              <button type="button" className="btn-primary btn-white-ocean" onClick={onRetry}>
                <RotateIcon width={16} height={16} />
                <span>Làm lại đề này</span>
              </button>
              {stats.wrong > 0 && (
                <button
                  type="button"
                  className="btn-amber-solid"
                  onClick={onPracticeWrongNow}
                >
                  <FlameIcon width={16} height={16} />
                  <span>Ôn lại {stats.wrong} câu sai</span>
                </button>
              )}
              <button type="button" className="btn-glass-light" onClick={onBackHome}>
                <ArrowLeftIcon width={16} height={16} />
                <span>Về trang chủ</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Review Section */}
      <main className="result-main">
        <div className="review-toolbar">
          <div className="filter-tabs" role="tablist" aria-label="Lọc câu hỏi xem lại">
            <span className="filter-lead">
              <FilterIcon width={15} height={15} />
              <span>Xem lại:</span>
            </span>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`filter-tab ${filter === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Tất cả ({stats.total})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'wrong'}
              className={`filter-tab tab-wrong ${filter === 'wrong' ? 'is-active' : ''}`}
              onClick={() => setFilter('wrong')}
            >
              Câu sai / bỏ qua ({stats.wrong + stats.skipped})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'correct'}
              className={`filter-tab tab-correct ${filter === 'correct' ? 'is-active' : ''}`}
              onClick={() => setFilter('correct')}
            >
              Câu đúng ({stats.correct})
            </button>
          </div>

          <button
            type="button"
            className={`btn-translate-q ${globalTranslate ? 'is-on' : ''}`}
            onClick={() => {
              const next = !globalTranslate
              setGlobalTranslate(next)
              setTranslatedIds({})
            }}
          >
            <TranslateIcon width={15} height={15} />
            <span>{globalTranslate ? 'Ẩn dịch tất cả' : 'Dịch tất cả'}</span>
          </button>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="review-empty-card">
            <p>Không có câu hỏi nào trong mục lọc này.</p>
          </div>
        ) : (
          <div className="review-list">
            {filteredQuestions.map(({ q, idx, ans }) => {
              const isSubmitted = Boolean(ans?.isSubmitted)
              const isCorrect = Boolean(ans?.isCorrect)
              const selectedIds = ans?.selectedIds ?? []
              const isTranslated =
                translatedIds[q.id] !== undefined ? translatedIds[q.id] : globalTranslate

              return (
                <article
                  key={q.id}
                  className={`review-card ${
                    !isSubmitted ? 'rev-skipped' : isCorrect ? 'rev-correct' : 'rev-wrong'
                  }`}
                >
                  <div className="rev-head">
                    <div className="rev-badges">
                      <span className="q-index-badge">Câu {idx + 1}</span>
                      {q.sourceExamTitle && (
                        <span className="q-source-badge">{q.sourceExamTitle}</span>
                      )}
                      {!isSubmitted ? (
                        <span className="rev-status-pill status-skip">Chưa trả lời</span>
                      ) : isCorrect ? (
                        <span className="rev-status-pill status-ok">
                          <CheckIcon width={13} height={13} /> Đúng
                        </span>
                      ) : (
                        <span className="rev-status-pill status-bad">
                          <XIcon width={13} height={13} /> Sai
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      className={`btn-translate-q btn-sm ${isTranslated ? 'is-on' : ''}`}
                      onClick={() =>
                        setTranslatedIds((prev) => ({
                          ...prev,
                          [q.id]: !isTranslated,
                        }))
                      }
                    >
                      <TranslateIcon width={14} height={14} />
                      <span>{isTranslated ? 'Ẩn dịch' : 'Dịch'}</span>
                    </button>
                  </div>

                  <p className="rev-stem-en">{q.questionEn}</p>
                  <div className={`translate-accordion ${isTranslated ? 'is-open' : ''}`}>
                    <div className="translate-accordion-inner">
                      <p className="q-stem-vi">
                        <span className="vi-tag">Dịch:</span> {q.questionVi}
                      </p>
                    </div>
                  </div>

                  {q.code && (
                    <div className="code-window code-window-compact">
                      <pre className="code-pre">
                        <code>{q.code}</code>
                      </pre>
                    </div>
                  )}

                  {q.questionEnAfterCode && (
                    <p className="rev-stem-en rev-stem-after">{q.questionEnAfterCode}</p>
                  )}

                  {q.code2 && (
                    <div className="code-window code-window-compact">
                      <pre className="code-pre">
                        <code>{q.code2}</code>
                      </pre>
                    </div>
                  )}

                  <ul className="rev-options">
                    {q.options.map((opt) => {
                      const picked = selectedIds.includes(opt.id)
                      const right = q.correctIds.includes(opt.id)
                      let cls = ''
                      if (right) cls = 'rev-opt-right'
                      else if (picked && !right) cls = 'rev-opt-wrong'

                      return (
                        <li key={opt.id} className={`rev-opt ${cls}`}>
                          <span className="rev-opt-key">{opt.id.toUpperCase()}</span>
                          <div className="rev-opt-text">
                            <span>{opt.textEn}</span>
                            <div className={`translate-accordion ${isTranslated ? 'is-open' : ''}`}>
                              <div className="translate-accordion-inner">
                                <span className="opt-text-vi">→ {opt.textVi}</span>
                              </div>
                            </div>
                          </div>
                          <span className="rev-opt-tag">
                            {right && picked && 'Bạn chọn ✓'}
                            {right && !picked && 'Đáp án đúng'}
                            {!right && picked && 'Bạn chọn ✗'}
                          </span>
                        </li>
                      )
                    })}
                  </ul>

                  {q.note && (
                    <div className="feedback-note rev-note">
                      <InfoIcon width={15} height={15} />
                      <span>{q.note}</span>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
