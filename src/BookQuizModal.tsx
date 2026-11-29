import React, { useEffect, useState } from 'react';
import { Award, BookOpen, CheckCircle2, HelpCircle, Loader2, X } from 'lucide-react';
import type { QuizQuestion } from './locationUtils';

export interface QuizRequestMeta {
  quizKey: string;
  bookId: string;
  title: string;
  author?: string;
  category?: string;
  description?: string;
  pageCount?: number;
  source?: 'posted' | 'exchanged';
}

interface KcQuizWin {
  kitobCoinCurrentUser?: { uid: string; displayName?: string } | null;
  openBookQuiz?: (meta: QuizRequestMeta) => void;
  addPoints?: (amount: number, reason: string) => void;
  syncLeaderboard?: () => void;
  updatePoints?: () => void;
  renderCabinet?: () => void;
  showToast?: (msg: string) => void;
  cloudDb?: {
    collection: (name: string) => {
      doc: (id: string) => {
        set: (data: Record<string, unknown>, opts?: { merge?: boolean }) => Promise<void>;
      };
    };
  } | null;
}

export function getQuizDoneMap(uid?: string): Record<string, { score: number; total: number; points: number; at: number }> {
  if (!uid) return {};
  try {
    return JSON.parse(localStorage.getItem('kitobcoin_quiz_done_v1_' + uid) || '{}') || {};
  } catch {
    return {};
  }
}

function saveQuizDoneEntry(
  uid: string,
  quizKey: string,
  entry: { score: number; total: number; points: number; at: number }
) {
  const cur = getQuizDoneMap(uid);
  cur[quizKey] = entry;
  try {
    localStorage.setItem('kitobcoin_quiz_done_v1_' + uid, JSON.stringify(cur));
  } catch {
    // ignore storage limits
  }
  const kcWin = window as unknown as KcQuizWin;
  if (kcWin.cloudDb) {
    kcWin.cloudDb
      .collection('users')
      .doc(uid)
      .set({ quizCompletions: cur, updatedAt: Date.now() }, { merge: true })
      .catch(() => {});
  }
}

export const BookQuizModal: React.FC = () => {
  const kcWin = window as unknown as KcQuizWin;
  const [meta, setMeta] = useState<QuizRequestMeta | null>(null);
  const [step, setStep] = useState<'setup' | 'loading' | 'quiz' | 'result'>('setup');
  const [pagesInput, setPagesInput] = useState<number>(100);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{ correct: number; total: number; pointsAwarded: number } | null>(null);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    kcWin.openBookQuiz = (incoming: QuizRequestMeta) => {
      if (!kcWin.kitobCoinCurrentUser) {
        kcWin.showToast?.('Test topshirish uchun avval tizimga kiring.');
        return;
      }
      setMeta(incoming);
      setPagesInput(incoming.pageCount && incoming.pageCount >= 20 ? incoming.pageCount : 100);
      setQuestions([]);
      setAnswers({});
      setResult(null);
      setError('');
      setStep('setup');
    };
    return () => {
      delete kcWin.openBookQuiz;
    };
  }, [kcWin]);

  if (!meta) return null;

  const uid = kcWin.kitobCoinCurrentUser?.uid || '';
  const alreadyRecord = uid ? getQuizDoneMap(uid)[meta.quizKey] : undefined;
  const safePages = Math.max(20, Math.min(3000, Number(pagesInput) || 100));
  const plannedCount = Math.max(1, Math.min(50, Math.floor(safePages / 20)));

  const close = () => setMeta(null);

  const startQuiz = async () => {
    setError('');
    setStep('loading');
    try {
      const res = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: meta.title,
          author: meta.author || '',
          category: meta.category || '',
          description: meta.description || '',
          pageCount: safePages,
        }),
      });
      const data = (await res.json()) as {
        questions?: QuizQuestion[];
        error?: string;
      };
      if (!res.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
        throw new Error(data.error || 'Test savollarini yaratib bo‘lmadi.');
      }
      setQuestions(data.questions);
      setAnswers({});
      setStep('quiz');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Xatolik yuz berdi.');
      setStep('setup');
    }
  };

  const submitQuiz = () => {
    if (Object.keys(answers).length < questions.length) {
      setError('Barcha savollarga javob belgilang.');
      return;
    }
    setError('');
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct += 1;
    });
    const earned = alreadyRecord ? 0 : correct * 2;
    if (earned > 0 && uid) {
      saveQuizDoneEntry(uid, meta.quizKey, {
        score: correct,
        total: questions.length,
        points: earned,
        at: Date.now(),
      });
      kcWin.addPoints?.(earned, 'Kitob testi: «' + meta.title + '»');
      kcWin.syncLeaderboard?.();
      kcWin.updatePoints?.();
      kcWin.renderCabinet?.();
    } else if (!alreadyRecord && uid) {
      saveQuizDoneEntry(uid, meta.quizKey, {
        score: 0,
        total: questions.length,
        points: 0,
        at: Date.now(),
      });
      kcWin.renderCabinet?.();
    }
    setResult({ correct, total: questions.length, pointsAwarded: earned });
    setStep('result');
  };

  return (
    <div
      className="auth-overlay"
      style={{ zIndex: 9500 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <section className="auth-box kc-quiz-box" style={{ maxWidth: 620, width: '94vw', textAlign: 'left' }}>
        <button className="auth-close" type="button" onClick={close} aria-label="Yopish">
          ×
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <BookOpen size={20} style={{ color: 'var(--cyan)', flexShrink: 0 }} />
          <div>
            <h2 style={{ margin: 0, fontSize: 19 }}>Kitobni o‘qib tugatdim — Test</h2>
            <p style={{ margin: '2px 0 0', fontSize: 13, color: 'var(--muted)' }}>
              «{meta.title}» {meta.author ? `· ${meta.author}` : ''}
            </p>
          </div>
        </div>

        {alreadyRecord && step === 'setup' && (
          <div className="notice" style={{ marginBottom: 12 }}>
            ✅ Siz bu kitob bo‘yicha testni allaqachon topshirgansiz ({alreadyRecord.score}/{alreadyRecord.total} to‘g‘ri, +{alreadyRecord.points} ball). Qayta mashq qilishingiz mumkin, lekin ball qayta berilmaydi.
          </div>
        )}

        {error && (
          <div
            style={{
              marginBottom: 12,
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid #f8717166',
              background: '#f8717118',
              color: '#fca5a5',
              fontSize: 13,
            }}
          >
            {error}
          </div>
        )}

        {step === 'setup' && (
          <div style={{ display: 'grid', gap: 12 }}>
            <label style={{ display: 'grid', gap: 6, fontSize: 13.5, fontWeight: 600 }}>
              Kitob nechchi betlik edi?
              <input
                type="number"
                min={20}
                max={3000}
                step={1}
                value={pagesInput}
                onChange={(e) => setPagesInput(Number(e.target.value) || 20)}
              />
            </label>
            <div className="card" style={{ padding: '12px 14px', fontSize: 13, color: 'var(--muted)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span>Savollar soni (har 20 betga 1 ta):</span>
                <b style={{ color: 'var(--text)' }}>{plannedCount} ta savol</b>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Mukofot (har to‘g‘ri javob uchun +2 ball):</span>
                <b style={{ color: 'var(--ok)' }}>+{plannedCount * 2} ⭐ ballgacha</b>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 4 }}>
              <button type="button" className="btn secondary" onClick={close}>
                Bekor qilish
              </button>
              <button type="button" className="btn primary" onClick={startQuiz}>
                Testni boshlash ({plannedCount} savol)
              </button>
            </div>
          </div>
        )}

        {step === 'loading' && (
          <div style={{ padding: '36px 12px', textAlign: 'center', color: 'var(--muted)' }}>
            <Loader2 size={28} className="kc-spin" style={{ color: 'var(--cyan)', marginBottom: 8 }} />
            <div>«{meta.title}» bo‘yicha {plannedCount} ta test savoli tayyorlanmoqda...</div>
          </div>
        )}

        {step === 'quiz' && (
          <div style={{ display: 'grid', gap: 14, maxHeight: '62vh', overflowY: 'auto', paddingRight: 4 }}>
            {questions.map((q, qIdx) => (
              <div key={q.id} className="card" style={{ padding: 14 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10, display: 'flex', gap: 8 }}>
                  <HelpCircle size={16} style={{ color: 'var(--purple)', flexShrink: 0, marginTop: 2 }} />
                  <span>
                    {qIdx + 1}. {q.question}
                  </span>
                </div>
                <div style={{ display: 'grid', gap: 7 }}>
                  {q.options.map((opt, optIdx) => {
                    const picked = answers[q.id] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        style={{
                          textAlign: 'left',
                          padding: '9px 12px',
                          borderRadius: 10,
                          border: picked ? '1px solid var(--cyan)' : '1px solid var(--line)',
                          background: picked ? 'rgba(34,211,238,0.14)' : 'transparent',
                          color: 'var(--text)',
                          cursor: 'pointer',
                          fontSize: 13.5,
                        }}
                      >
                        <b>{String.fromCharCode(65 + optIdx)}.</b> {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 4 }}>
              <button type="button" className="btn secondary" onClick={() => setStep('setup')}>
                Orqaga
              </button>
              <button type="button" className="btn primary" onClick={submitQuiz}>
                Javoblarni tekshirish
              </button>
            </div>
          </div>
        )}

        {step === 'result' && result && (
          <div style={{ display: 'grid', gap: 12, maxHeight: '62vh', overflowY: 'auto', paddingRight: 4 }}>
            <div className="card" style={{ padding: 16, textAlign: 'center', borderColor: '#34d39966' }}>
              <Award size={32} style={{ color: 'var(--ok)', marginBottom: 6 }} />
              <h3 style={{ margin: '0 0 4px' }}>
                Natija: {result.correct} / {result.total} ta to‘g‘ri
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--ok)', fontWeight: 700 }}>
                {result.pointsAwarded > 0
                  ? `+${result.pointsAwarded} ⭐ ball hisobingizga qo‘shildi!`
                  : alreadyRecord
                  ? 'Mashq yakunlandi (ball avval olingan).'
                  : 'To‘g‘ri javob bo‘lmadi — qayta urinib ko‘ring!'}
              </p>
            </div>

            {questions.map((q, qIdx) => {
              const userAns = answers[q.id];
              const isOk = userAns === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="card"
                  style={{
                    padding: 12,
                    borderColor: isOk ? '#34d39955' : '#f8717155',
                    fontSize: 13,
                  }}
                >
                  <div style={{ display: 'flex', gap: 8, fontWeight: 700, marginBottom: 4 }}>
                    {isOk ? (
                      <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                    ) : (
                      <X size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                    )}
                    <span>
                      {qIdx + 1}. {q.question}
                    </span>
                  </div>
                  <div style={{ color: isOk ? 'var(--ok)' : 'var(--danger)', marginBottom: 3 }}>
                    Sizning javobingiz: {q.options[userAns] || '—'}
                  </div>
                  {!isOk && (
                    <div style={{ color: 'var(--ok)', marginBottom: 3 }}>
                      To‘g‘ri javob: {q.options[q.correctIndex]}
                    </div>
                  )}
                  <div style={{ color: 'var(--muted)', fontSize: 12 }}>{q.explanation}</div>
                </div>
              );
            })}

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn primary" onClick={close}>
                Yopish
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
