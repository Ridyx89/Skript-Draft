"use client";
import { useEffect, useState } from "react";

const MODES = [["light", "Clair"], ["dark", "Sombre"], ["amoled", "AMOLED"]];

export default function ThemeSwitch() {
  const [mode, setMode] = useState(null);
  useEffect(() => setMode(document.documentElement.dataset.mode || "light"), []);
  const pick = (m) => {
    document.documentElement.dataset.mode = m;
    try { localStorage.setItem("skript-mode", m); } catch {}
    setMode(m);
  };
  return (
    <div className="seg-group theme" role="group" aria-label="Thème">
      {MODES.map(([m, l]) => (
        <button key={m} type="button" className={`seg${mode === m ? " on" : ""}`} onClick={() => pick(m)}>{l}</button>
      ))}
    </div>
  );
}
