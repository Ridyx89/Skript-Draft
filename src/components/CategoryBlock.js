"use client";
import Chev from "./Chev";

// Une catégorie (Nouveautés / Modifications / Corrections) repliable, avec animation
export default function CategoryBlock({ section, open, onToggle, style }) {
  return (
    <section className={`cat cat-${section.kind}${open ? " open" : ""}`} style={style}>
      <button type="button" className="cat-head" onClick={onToggle} aria-expanded={open}>
        <span className="cat-dot" />
        <span className="cat-label">{section.label}</span>
        <span className="cat-count">{section.items.length}</span>
        <Chev />
      </button>
      <div className="acc" inert={!open}>
        <div><ul className="ticks cat-list">{section.items.map((t, j) => <li key={j}>{t}</li>)}</ul></div>
      </div>
    </section>
  );
}
