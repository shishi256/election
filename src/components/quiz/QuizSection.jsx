import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, CheckCircle2, XCircle, RotateCcw, Zap, Award, Star } from 'lucide-react';
import { quizQuestions } from '../../data/quizQuestions';

export default function QuizSection({ onComplete }) {
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => [...quizQuestions].sort(() => Math.random() - 0.5).slice(0, 10), [started]);
  const q = questions[currentQ];

  const handleSelect = (idx) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    const correct = idx === q.correct;
    if (correct) setScore(s => s + 1);
    setAnswers(p => [...p, { qId: q.id, selected: idx, correct }]);
  };

  const handleNext = () => {
    if (currentQ + 1 >= questions.length) {
      setFinished(true);
      if (onComplete) onComplete(score + (selected === q?.correct ? 0 : 0), questions.length);
    } else {
      setCurrentQ(c => c + 1);
      setSelected(null);
      setShowResult(false);
    }
  };

  const restart = () => {
    setStarted(true);
    setCurrentQ(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
    setFinished(false);
  };

  const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
  const confettiColors = ['#6366f1', '#22d3ee', '#a855f7', '#f59e0b', '#22c55e', '#ef4444'];

  if (!started) {
    return (
      <section id="quiz" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="bg-orb" style={{ width: 400, height: 400, bottom: '10%', right: '-5%', background: 'radial-gradient(circle, var(--accent-secondary), transparent)' }} />
        <div className="section-container" style={{ textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="section-title">Election <span className="gradient-text">Quiz</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto 40px' }}>Test your knowledge about elections and democracy!</p>
            <motion.div className="glass-card" style={{ maxWidth: 500, margin: '0 auto', padding: 40, textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: 20 }}>🧠</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 12 }}>Ready to Test Your Knowledge?</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>10 questions about elections, voting, and democracy</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: 30 }}>Instant feedback • Score tracking • Fun facts</p>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="glow-btn" onClick={() => setStarted(true)} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Zap size={18} /> Start Quiz
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    );
  }

  if (finished) {
    return (
      <section id="quiz" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="section-container" style={{ textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="glass-card" style={{ maxWidth: 550, margin: '0 auto', padding: 40, position: 'relative', overflow: 'hidden' }}>
            {pct >= 70 && Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className="confetti-piece" style={{ left: `${Math.random() * 100}%`, background: confettiColors[i % confettiColors.length], animationDelay: `${Math.random() * 2}s`, animationDuration: `${2 + Math.random() * 2}s` }} />
            ))}
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
              {pct >= 80 ? <Trophy size={64} color="#f59e0b" /> : pct >= 50 ? <Award size={64} color="#6366f1" /> : <Star size={64} color="#22d3ee" />}
            </motion.div>
            <h3 style={{ fontSize: '2rem', fontWeight: 900, marginTop: 20 }}>{pct >= 80 ? '🎉 Amazing!' : pct >= 50 ? '👏 Good Job!' : '💪 Keep Learning!'}</h3>
            <p style={{ fontSize: '3rem', fontWeight: 900, marginTop: 8 }} className="gradient-text">{score}/{questions.length}</p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>You scored {pct}% — {pct >= 80 ? "you're an election expert!" : pct >= 50 ? "you know your stuff!" : "keep exploring to learn more!"}</p>
            <div style={{ width: '100%', height: 8, borderRadius: 4, background: 'var(--bg-secondary)', marginBottom: 30, overflow: 'hidden' }}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, delay: 0.5 }} style={{ height: '100%', borderRadius: 4, background: pct >= 80 ? '#22c55e' : pct >= 50 ? '#f59e0b' : '#ef4444' }} />
            </div>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="glow-btn" onClick={restart} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <RotateCcw size={18} /> Try Again
            </motion.button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="quiz" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 className="section-title">Election <span className="gradient-text">Quiz</span></h2>
        </motion.div>

        <motion.div className="glass-card" style={{ maxWidth: 700, margin: '0 auto', padding: 32 }}>
          {/* Progress */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Question {currentQ + 1}/{questions.length}</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', fontWeight: 700 }}>Score: {score}</span>
          </div>
          <div style={{ width: '100%', height: 4, borderRadius: 2, background: 'var(--bg-secondary)', marginBottom: 28, overflow: 'hidden' }}>
            <motion.div animate={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} style={{ height: '100%', borderRadius: 2, background: 'var(--gradient-accent)' }} />
          </div>

          {/* Question */}
          <AnimatePresence mode="wait">
            <motion.div key={currentQ} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <div style={{ display: 'inline-block', padding: '4px 12px', borderRadius: 20, background: q.difficulty === 'easy' ? '#22c55e20' : q.difficulty === 'medium' ? '#f59e0b20' : '#ef444420', color: q.difficulty === 'easy' ? '#22c55e' : q.difficulty === 'medium' ? '#f59e0b' : '#ef4444', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: 16 }}>{q.difficulty}</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 24, lineHeight: 1.5 }}>{q.question}</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {q.options.map((opt, idx) => {
                  let borderCol = 'var(--border-glass)';
                  let bg = 'transparent';
                  if (showResult && idx === q.correct) { borderCol = '#22c55e'; bg = 'rgba(34,197,94,0.1)'; }
                  else if (showResult && idx === selected && idx !== q.correct) { borderCol = '#ef4444'; bg = 'rgba(239,68,68,0.1)'; }
                  else if (idx === selected && !showResult) { borderCol = 'var(--accent-primary)'; bg = 'var(--glow-primary)'; }

                  return (
                    <motion.button key={idx} whileHover={!showResult ? { scale: 1.02 } : {}} whileTap={!showResult ? { scale: 0.98 } : {}} onClick={() => handleSelect(idx)}
                      style={{ padding: '14px 18px', borderRadius: 12, background: bg, border: `2px solid ${borderCol}`, cursor: showResult ? 'default' : 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontSize: '0.95rem', transition: 'all 0.3s ease' }}>
                      <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', flexShrink: 0 }}>
                        {showResult && idx === q.correct ? <CheckCircle2 size={16} color="#22c55e" /> : showResult && idx === selected ? <XCircle size={16} color="#ef4444" /> : String.fromCharCode(65 + idx)}
                      </div>
                      {opt}
                    </motion.button>
                  );
                })}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {showResult && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ marginTop: 20, padding: '14px 18px', borderRadius: 12, background: selected === q.correct ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.08)', border: `1px solid ${selected === q.correct ? '#22c55e30' : '#ef444430'}` }}>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>💡 {q.explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {showResult && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="glow-btn" onClick={handleNext} style={{ padding: '10px 24px', fontSize: '0.9rem' }}>
                    {currentQ + 1 >= questions.length ? 'See Results' : 'Next Question →'}
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
