import { createContext, useContext, useEffect, useState } from "react";

const StoreContext = createContext(null);
const KEY = "espagnol-app-v1";

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    xp: 0,
    streak: 0,
    lastDay: null,
    completedUnits: {}, // { [unitId]: true }
    srs: {}, // { [wordKey]: { interval: days, due: epoch, box: 0..3 } }
    learnedWords: 0,
  };
}

export function StoreProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {}
  }, [state]);

  const api = {
    state,
    addXp: (n) => setState((s) => ({ ...s, xp: s.xp + n, learnedWords: s.learnedWords + 0 })),
    completeUnit: (unitId) =>
      setState((s) => ({
        ...s,
        completedUnits: { ...s.completedUnits, [unitId]: true },
      })),
    setSrs: (wordKey, entry) =>
      setState((s) => ({ ...s, srs: { ...s.srs, [wordKey]: entry } })),
    bumpStreak: () =>
      setState((s) => {
        const today = new Date().toDateString();
        if (s.lastDay === today) return s;
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        const streak = s.lastDay === yesterday ? s.streak + 1 : 1;
        return { ...s, streak, lastDay: today };
      }),
    level: () => Math.floor(state.xp / 100) + 1,
  };

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
