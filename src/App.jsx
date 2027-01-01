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
          <span>{activeUnit.unit.title}</span>
          <span className="xp">{store.state.xp} XP · Niv. {store.level()}</span>
        </header>
        <main className="content">
          <UnitCard unit={activeUnit.unit} course={course} />
        </main>
      </div>
    );
  }

  return (
    <div className="screen">
      <header className="topbar">
        <span className="brand">🇪🇸 Español Rápido</span>
        <div className="stats">
          <span className="streak">🔥 {store.state.streak}</span>
          <span className="xp">{store.state.xp} XP · Niv. {store.level()}</span>
        </div>
      </header>

      <main className="content">
        <h1>Apprends l'espagnol en 5 min/jour</h1>
        <p className="sub">Clique sur un niveau pour commencer.</p>
        {courses.map((c) => {
          const done = c.units.filter((u) => store.state.completedUnits[u.id]).length;
          return (
            <div
              key={c.id}
              className={`course ${openCourse === c.id ? "open" : ""}`}
              onClick={() => setOpenCourse(openCourse === c.id ? null : c.id)}
              style={{ borderLeftColor: c.color }}
            >
              <div className="course-head">
                <strong>{c.title}</strong>
                <span>{done}/{c.units.length}</span>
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
                    <span>{u.icon} {u.title}</span>
                    {store.state.completedUnits[u.id] ? "✅" : ""}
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
