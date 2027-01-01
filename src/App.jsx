import { useState } from "react";
import courses from "./data/lessons.js";
import { useStore, StoreProvider } from "./context/Store.jsx";
import UnitCard from "./components/UnitCard.jsx";
import "./App.css";

function Shell() {
  const [openCourse, setOpenCourse] = useState(null);
  const [view, setView] = useState("home");
  const [activeUnit, setActiveUnit] = useState(null);
  const store = useStore();

  if (view === "unit" && activeUnit) {
    const course = courses.find((c) => c.id === activeUnit.courseId);
    return (
      <div className="screen">
        <header className="topbar">
          <button className="back" onClick={() => setView("home")}>←</button>
          <span className="brand">{activeUnit.unit.icon} <em>{activeUnit.unit.title}</em></span>
          <span className="stat xp">⭐ {store.state.xp}</span>
        </header>
        <main className="content pop">
          <UnitCard unit={activeUnit.unit} course={course} />
        </main>
      </div>
    );
  }

  const totalDone = courses.flatMap((c) => c.units).filter((u) => store.state.completedUnits[u.id]).length;
  const totalUnits = courses.flatMap((c) => c.units).length;

  return (
    <div className="screen">
      <header className="topbar">
        <span className="brand">🇪🇸 <em>Español Rápido</em></span>
        <div className="stats">
          <span className="stat streak">🔥 {store.state.streak}</span>
          <span className="stat xp">Niv. {store.level()}</span>
        </div>
      </header>

      <main className="content">
        <div className="hero-banner">
          🌎 Apprends à te débrouiller en voyage
          <small>{totalDone}/{totalUnits} situations maîtrisées · +10 XP par unité</small>
        </div>

        <h1>Mises en situation</h1>
        <p className="sub">Des phrases concrètes pour te débrouiller, du plus essentiel au plus difficile.</p>

        {courses.map((c) => {
          const done = c.units.filter((u) => store.state.completedUnits[u.id]).length;
          return (
            <div
              key={c.id}
              className={`course ${openCourse === c.id ? "open" : ""}`}
              onClick={() => setOpenCourse(openCourse === c.id ? null : c.id)}
              style={{ "--c": c.color }}
            >
              <div className="course-head">
                <strong>{c.title}</strong>
                <span className="pill">{done}/{c.units.length}</span>
              </div>
              {openCourse === c.id &&
                c.units.map((u) => (
                  <div
                    key={u.id}
                    className="unit-row"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveUnit({ unit: u, courseId: c.id });
                      setView("unit");
                    }}
                  >
                    <span className="u-title">
                      {u.icon} {u.title}
                    </span>
                    {store.state.completedUnits[u.id] && <span className="u-check">✓</span>}
                  </div>
                ))}
            </div>
          );
        })}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
