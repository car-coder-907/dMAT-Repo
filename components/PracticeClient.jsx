"use client";

import { useMemo, useState } from "react";
import { practiceSets } from "@/lib/content";

function saveAttempt({ setSlug, title, correct, total }) {
  const current = JSON.parse(localStorage.getItem("dmat_quiz_results") || "[]");
  const attempt = {
    id: Date.now(),
    date: new Date().toISOString(),
    setSlug,
    title,
    correct,
    total,
    score: total ? Math.round((correct / total) * 100) : 0
  };
  localStorage.setItem("dmat_quiz_results", JSON.stringify([attempt, ...current].slice(0, 25)));
}

export default function PracticeClient() {
  const [setSlug, setSetSlug] = useState(practiceSets[0]?.slug || "");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const activeSet = useMemo(() => practiceSets.find((set) => set.slug === setSlug) || practiceSets[0], [setSlug]);
  const pool = activeSet?.questions || [];
  const current = pool[index];
  const correct = answers.filter((answer) => answer.correct).length;
  const progress = pool.length ? Math.round(((index + (finished ? 1 : 0)) / pool.length) * 100) : 0;

  function changeSet(nextSlug) {
    setSetSlug(nextSlug);
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
  }

  function choose(choiceIndex) {
    if (selected !== null || finished) return;
    const isCorrect = choiceIndex === current.answer;
    setSelected(choiceIndex);
    setAnswers((prev) => [...prev, { prompt: current.prompt, correct: isCorrect }]);
  }

  function next() {
    if (index + 1 >= pool.length) {
      setFinished(true);
      try {
        saveAttempt({ setSlug: activeSet.slug, title: activeSet.title, correct: answers.filter((answer) => answer.correct).length, total: pool.length });
      } catch (error) {
        console.warn("Could not save attempt", error);
      }
      return;
    }
    setIndex((prev) => prev + 1);
    setSelected(null);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
  }

  return (
    <div className="quiz-shell">
      <aside className="quiz-sidebar">
        <span className="eyebrow">Practice mode</span>
        <h2>Choose diagnostic</h2>
        <p className="muted">Attempts are saved locally and displayed on the progress page.</p>
        <div className="module-list">
          {practiceSets.map((set) => (
            <button
              key={set.slug}
              className={`module-button ${setSlug === set.slug ? "active" : ""}`}
              onClick={() => changeSet(set.slug)}
            >
              {set.title}
            </button>
          ))}
        </div>
      </aside>

      <section className="quiz-main">
        {!finished && current && (
          <>
            <div className="meta-row">
              <span className="pill">{activeSet.category}</span>
              <span>{index + 1} / {pool.length}</span>
            </div>
            <div className="progress-bar" aria-label="Quiz progress"><span style={{ width: `${progress}%` }} /></div>
            <h2>{current.prompt}</h2>
            <div className="choice-grid">
              {current.choices.map((choice, choiceIndex) => {
                let state = "";
                if (selected !== null && choiceIndex === current.answer) state = "correct";
                if (selected === choiceIndex && choiceIndex !== current.answer) state = "wrong";
                return (
                  <button key={choice} className={`choice ${state}`} onClick={() => choose(choiceIndex)}>
                    <strong>{String.fromCharCode(65 + choiceIndex)}.</strong> {choice}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <div className="explanation">
                <strong>{selected === current.answer ? "Correct" : "Not quite"}</strong>
                <p className="muted">{current.explanation}</p>
                <button className="button" onClick={next}>{index + 1 >= pool.length ? "Finish quiz" : "Next question"}</button>
              </div>
            )}
          </>
        )}

        {finished && (
          <div>
            <span className="eyebrow">Result</span>
            <h2>{correct} / {pool.length} correct</h2>
            <p className="muted">Score: {pool.length ? Math.round((correct / pool.length) * 100) : 0}%. Review weak areas, then retake the quiz with no notes.</p>
            <div className="action-row">
              <button className="button" onClick={restart}>Retake quiz</button>
              <button className="button-secondary" onClick={() => changeSet(practiceSets[0].slug)}>Back to first diagnostic</button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
