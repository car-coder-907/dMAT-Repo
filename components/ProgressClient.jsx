"use client";

import { useEffect, useMemo, useState } from "react";

export default function ProgressClient() {
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    try {
      setAttempts(JSON.parse(localStorage.getItem("dmat_quiz_results") || "[]"));
    } catch {
      setAttempts([]);
    }
  }, []);

  const stats = useMemo(() => {
    const totalAttempts = attempts.length;
    const totalQuestions = attempts.reduce((sum, item) => sum + item.total, 0);
    const totalCorrect = attempts.reduce((sum, item) => sum + item.correct, 0);
    const average = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const best = attempts.length ? Math.max(...attempts.map((item) => item.score)) : 0;
    return { totalAttempts, totalQuestions, average, best };
  }, [attempts]);

  function clearProgress() {
    localStorage.removeItem("dmat_quiz_results");
    setAttempts([]);
  }

  return (
    <div className="grid" style={{ gap: 24 }}>
      <div className="stat-grid">
        <div className="stat"><strong>{stats.totalAttempts}</strong><span className="muted">Attempts</span></div>
        <div className="stat"><strong>{stats.totalQuestions}</strong><span className="muted">Questions</span></div>
        <div className="stat"><strong>{stats.average}%</strong><span className="muted">Average</span></div>
        <div className="stat"><strong>{stats.best}%</strong><span className="muted">Best score</span></div>
      </div>

      <div className="card">
        <div className="section-title" style={{ marginBottom: 12 }}>
          <div>
            <span className="eyebrow">History</span>
            <h2>Recent attempts</h2>
          </div>
          {attempts.length > 0 && <button className="button-secondary" onClick={clearProgress}>Clear progress</button>}
        </div>

        {attempts.length === 0 ? (
          <p className="muted">No quiz attempts yet. Go to Practice and complete your first diagnostic.</p>
        ) : (
          <div className="task-list">
            {attempts.map((attempt) => (
              <div className="task-item" key={attempt.id}>
                <div>
                  <strong>{attempt.title}</strong>
                  <small>{new Date(attempt.date).toLocaleString()} · {attempt.correct}/{attempt.total} correct</small>
                </div>
                <span className="status">{attempt.score}%</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
