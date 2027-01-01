import { useState } from "react";
import { useStore } from "../context/Store.jsx";

// Prononciation via SpeechSynthesis API (natif, pas de serveur requis)
function speak(text) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "es-ES";
    u.rate = 0.85;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } catch (e) {}
}

export default function UnitCard({ unit, course }) {
  const [tab, setTab] = useState("words");
  const [flipped, setFlipped] = useState({});
  const store = useStore();

  const wordKey = (w) => `${unit.id}::${w.es}::${w.fr}`;

  return (
    <div className="unit-card">
      <div className="unit-head">
        <span className="unit-icon">{unit.icon}</span>
        <div>
          <h2>{unit.title}</h2>
          <p style={{ color: course.color }}>{course.id}</p>
        </div>
      </div>

      <div className="tabs">
        <button className={tab === "words" ? "on" : ""} onClick={() => setTab("words")}>
          Vocabulaire
        </button>
        <button className={tab === "phrases" ? "on" : ""} onClick={() => setTab("phrases")}>
          Phrases
        </button>
        <button className={tab === "quiz" ? "on" : ""} onClick={() => setTab("quiz")}>
          Quiz
        </button>
      </div>

      {tab === "words" && (
        <div className="card-grid">
          {unit.words.map((w) => {
            const key = wordKey(w);
            const srs = store.state.srs[key];
            const isDue = srs && srs.due <= Date.now();
            return (
              <div
                key={key}
                className={`flashcard ${flipped[key] ? "flip" : ""} ${isDue ? "due" : ""}`}
                onClick={() => setFlipped((f) => ({ ...f, [key]: !f[key] }))}
              >
                <div className="face front">
                  <strong>{w.es}</strong>
                  <button className="speak" onClick={(e) => { e.stopPropagation(); speak(w.es); }}>
                    🔊
                  </button>
                  {isDue && <span className="due-badge">À réviser</span>}
                </div>
                <div className="face back">
                  <strong>{w.fr}</strong>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "phrases" && (
        <div className="phrase-list">
          {unit.phrases.map((p, i) => (
            <div key={i} className="phrase-row">
              <div>
                <strong>{p.es}</strong>
                <p>{p.fr}</p>
              </div>
              <button className="speak" onClick={() => speak(p.es)}>
                🔊
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === "quiz" && <Quiz unit={unit} onDone={() => { store.completeUnit(unit.id); store.addXp(20); }} />}

      <button
        className="complete-btn"
        onClick={() => {
          store.completeUnit(unit.id);
          store.addXp(10);
        }}
      >
        Marquer comme terminé · +10 XP
      </button>
    </div>
  );
}

function Quiz({ unit, onDone }) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [sel, setSel] = useState(null);
  const [done, setDone] = useState(false);

  if (done)
    return (
      <div className="quiz-result">
        <h3>Score : {score} / {unit.quiz.length}</h3>
        <button className="speak" onClick={() => { setI(0); setScore(0); setSel(null); setDone(false); }}>
          Recommencer
        </button>
      </div>
    );

  const q = unit.quiz[i];
  return (
    <div className="quiz-box">
      <p className="q-progress">
        Question {i + 1} / {unit.quiz.length}
      </p>
      <p className="q-text">{q.q}</p>
      <div className="q-opts">
        {q.options.map((o, idx) => (
          <button
            key={idx}
            className={`q-opt ${sel === idx ? (sel === q.a ? "right" : "wrong") : ""}`}
            onClick={() => {
              setSel(idx);
              if (idx === q.a) setScore((s) => s + 1);
              setTimeout(
                () => {
                  setSel(null);
                  if (i + 1 < unit.quiz.length) setI(i + 1);
                  else {
                    setDone(true);
                    onDone();
                  }
                },
                sel === q.a ? 400 : 800
              );
            }}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
