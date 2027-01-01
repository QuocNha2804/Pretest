import { useState } from 'react'
import type { MouseEvent } from 'react'
import { findQuestionByKey, TOTAL_QUESTIONS } from '../data/exams'
import type { Exam, ExamBestRecord, MistakeRecord } from '../types/quiz'
import {
  ArrowRightIcon,
  BookOpenIcon,
  FlameIcon,
  RotateIcon,
  SparkleIcon,
  TrashIcon,
  TrophyIcon,
  WaveIcon,
} from './Icons'

interface HomeViewProps {
  exams: Exam[]
  mistakes: Record<string, MistakeRecord>
  history: Record<string, ExamBestRecord>
  onStartExam: (exam: Exam) => void
  onStartMistakePractice: () => void
  onRemoveMistake: (key: string) => void
  onClearMistakes: () => void
}

function handleTiltMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const px = x / rect.width
  const py = y / rect.height
  const rx = (0.5 - py) * 6
  const ry = (px - 0.5) * 7
  e.currentTarget.style.setProperty('--mx', `${x}px`)
  e.currentTarget.style.setProperty('--my', `${y}px`)
  e.currentTarget.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
  e.currentTarget.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
}

function handleTiltLeave(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}

export function HomeView({
  exams,
  mistakes,
  history,
  onStartExam,
  onStartMistakePractice,
  onRemoveMistake,
  onClearMistakes,
}: HomeViewProps) {
  const [confirmClear, setConfirmClear] = useState(false)

  const mistakeList = Object.values(mistakes).sort(
    (a, b) => b.wrongCount - a.wrongCount || b.lastWrongAt - a.lastWrongAt,
  )
  const completedCount = exams.filter((e) => (history[e.id]?.attempts ?? 0) > 0).length
  const totalAttempts = Object.values(history).reduce((sum, h) => sum + h.attempts, 0)

  return (
    <div className="home-wrapper">
      {/* Ocean Hero Section */}
      <header className="ocean-hero">
        <div className="ocean-hero-inner">
          <div className="brand-pill">
            <WaveIcon width={16} height={16} />
            <span>Pretest Ocean · IUH Edition</span>
          </div>

          <h1 className="hero-title">
            Ôn thi Trắc nghiệm <span className="hero-accent">Song ngữ</span> mượt mà &amp; dễ nhớ
          </h1>

          <p className="hero-subtitle">
            4 bộ đề đầy đủ <strong>{TOTAL_QUESTIONS} câu hỏi</strong> Anh – Việt, hỗ trợ nút dịch
            tức thì ở từng câu, chấm đáp án ngay khi chọn và tự động lưu lại các câu hay sai vào{' '}
            <code>localStorage</code> để ôn luyện đúng trọng tâm.
          </p>

          <div className="hero-stats-grid">
            <div className="stat-chip">
              <div className="stat-chip-icon">
                <BookOpenIcon width={18} height={18} />
              </div>
              <div>
                <div className="stat-chip-val">{exams.length} Đề</div>
                <div className="stat-chip-label">{TOTAL_QUESTIONS} câu song ngữ</div>
              </div>
            </div>

            <div className="stat-chip">
              <div className="stat-chip-icon stat-icon-amber">
                <FlameIcon width={18} height={18} />
              </div>
              <div>
                <div className="stat-chip-val">{mistakeList.length} Câu</div>
                <div className="stat-chip-label">Hay sai đang lưu</div>
              </div>
            </div>

            <div className="stat-chip">
              <div className="stat-chip-icon stat-icon-teal">
                <TrophyIcon width={18} height={18} />
              </div>
              <div>
                <div className="stat-chip-val">
                  {completedCount}/{exams.length} Đề
                </div>
                <div className="stat-chip-label">{totalAttempts} lượt làm bài</div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated layered wave SVG */}
        <div className="hero-waves" aria-hidden="true">
          <svg
            className="wave-svg wave-back"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <path d="M0,64 C240,120 480,10 720,64 C960,118 1200,12 1440,56 L1440,120 L0,120 Z" />
          </svg>
          <svg
            className="wave-svg wave-front"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <path d="M0,78 C320,18 640,116 960,62 C1200,20 1340,72 1440,60 L1440,120 L0,120 Z" />
          </svg>
        </div>
      </header>

      <main className="home-main">
        {/* Exam Selection Grid */}
        <section className="section-block" aria-labelledby="exam-list-heading">
          <div className="section-header">
            <div>
              <h2 id="exam-list-heading" className="section-title">
                Chọn bộ đề thi
              </h2>
              <p className="section-desc">
                Nhấn vào một đề để bắt đầu làm bài ngay — có bảng số câu bên phải và thanh tiến độ trực quan.
              </p>
            </div>
          </div>

          <div className="exam-grid">
            {exams.map((exam, index) => {
              const record = history[exam.id]
              const bestPct =
                record && record.total > 0
                  ? Math.round((record.bestScore / record.total) * 100)
                  : null
              const examMistakes = mistakeList.filter((m) => m.examId === exam.id).length

              return (
                <article
                  key={exam.id}
                  className="exam-card tilt-card"
                  style={{ animationDelay: `${index * 70}ms` }}
                  onMouseMove={handleTiltMove}
                  onMouseLeave={handleTiltLeave}
                  onClick={() => onStartExam(exam)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onStartExam(exam)
                    }
                  }}
                >
                  <div className="card-sheen" aria-hidden="true" />
                  <div className="exam-card-top">
                    <span className="exam-badge">{exam.badge}</span>
                    <div className="exam-meta-pills">
                      <span className="meta-pill">{exam.questions.length} câu</span>
                      {examMistakes > 0 && (
                        <span className="meta-pill meta-pill-amber">
                          {examMistakes} hay sai
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="exam-card-title">{exam.title}</h3>
                  <p className="exam-card-desc">{exam.description}</p>

                  <div className="exam-card-footer">
                    {record && bestPct !== null ? (
                      <div className="best-score-wrap">
                        <span className="best-score-label">Cao nhất</span>
                        <span className="best-score-value">
                          {record.bestScore}/{record.total} ({bestPct}%)
                        </span>
                      </div>
                    ) : (
                      <span className="not-tried-label">Chưa làm lần nào</span>
                    )}

                    <span className="exam-cta">
                      <span>{bestPct !== null ? 'Làm lại' : 'Bắt đầu'}</span>
                      <ArrowRightIcon width={16} height={16} />
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* Mistake Bank Panel */}
        <section className="section-block" aria-labelledby="mistake-bank-heading">
          <div
            className="mistake-bank-panel"
            onMouseMove={handleTiltMove}
            onMouseLeave={handleTiltLeave}
          >
            <div className="card-sheen" aria-hidden="true" />
            <div className="mistake-bank-head">
              <div className="mistake-bank-title-row">
                <div className="mistake-icon-box">
                  <FlameIcon width={22} height={22} />
                </div>
                <div>
                  <h2 id="mistake-bank-heading" className="mistake-title">
                    Kho Câu Hay Sai (tự lưu localStorage)
                  </h2>
                  <p className="mistake-subtitle">
                    Mỗi câu chọn sai sẽ tự động được ghi nhớ tại trình duyệt. Trả lời đúng 2 lần liên tiếp trong chế độ ôn luyện, câu sẽ tự được đánh dấu đã nắm vững!
                  </p>
                </div>
              </div>

              <div className="mistake-actions">
                {mistakeList.length > 0 && (
                  <>
                    <button
                      type="button"
                      className="btn-primary btn-ocean-pulse"
                      onClick={onStartMistakePractice}
                    >
                      <RotateIcon width={16} height={16} />
                      <span>Ôn luyện ngay ({mistakeList.length} câu)</span>
                    </button>

                    {!confirmClear ? (
                      <button
                        type="button"
                        className="btn-ghost-danger"
                        onClick={() => setConfirmClear(true)}
                      >
                        <TrashIcon width={16} height={16} />
                        <span>Xóa tất cả</span>
                      </button>
                    ) : (
                      <div className="confirm-inline">
                        <button
                          type="button"
                          className="btn-danger-solid"
                          onClick={() => {
                            onClearMistakes()
                            setConfirmClear(false)
                          }}
                        >
                          Xác nhận xóa
                        </button>
                        <button
                          type="button"
                          className="btn-ghost"
                          onClick={() => setConfirmClear(false)}
                        >
                          Hủy
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {mistakeList.length === 0 ? (
              <div className="mistake-empty">
                <SparkleIcon width={22} height={22} className="mistake-empty-icon" />
                <div>
                  <strong>Chưa có câu sai nào được lưu.</strong>
                  <p>
                    Bắt đầu làm một bộ đề ở trên — những câu bạn trả lời nhầm sẽ tự xuất hiện tại đây để bạn luyện lại bất cứ lúc nào.
                  </p>
                </div>
              </div>
            ) : (
              <div className="mistake-preview-list">
                {mistakeList.slice(0, 6).map((item) => {
                  const found = findQuestionByKey(item.key)
                  if (!found) return null
                  return (
                    <div key={item.key} className="mistake-item-row">
                      <div className="mistake-item-main">
                        <div className="mistake-item-badges">
                          <span className="mistake-exam-tag">{found.exam.badge}</span>
                          <span className="mistake-qnum-tag">
                            Câu #{found.question.originalNumber}
                          </span>
                          <span className="mistake-count-tag">
                            Sai {item.wrongCount} lần
                          </span>
                          {item.correctStreak > 0 && (
                            <span className="mistake-streak-tag">
                              Đúng {item.correctStreak}/2
                            </span>
                          )}
                        </div>
                        <p className="mistake-item-text">{found.question.questionEn}</p>
                      </div>
                      <button
                        type="button"
                        className="icon-btn-subtle"
                        title="Xóa khỏi kho câu hay sai"
                        aria-label={`Xóa câu ${found.question.originalNumber} khỏi kho câu hay sai`}
                        onClick={() => onRemoveMistake(item.key)}
                      >
                        <TrashIcon width={15} height={15} />
                      </button>
                    </div>
                  )
                })}
                {mistakeList.length > 6 && (
                  <p className="mistake-more-note">
                    Và còn <strong>{mistakeList.length - 6} câu khác</strong> đang chờ bạn ôn luyện.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <p>
          Dữ liệu lưu hoàn toàn cục bộ trên trình duyệt của bạn (<code>localStorage</code>) · Pretest Ocean
        </p>
      </footer>
    </div>
  )
}
