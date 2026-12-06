"use client";
import { useState } from "react";
import CategoryBlock from "./CategoryBlock";

export default function LatestNotes({ sections }) {
  const [open, setOpen] = useState(() => new Set(sections.map((s) => s.kind)));
  const allOpen = open.size === sections.length;
  const flip = (k) => setOpen((o) => { const n = new Set(o); n.has(k) ? n.delete(k) : n.add(k); return n; });
  return (
    <>
      <div className="cl-tools">
        <span className="muted small">{sections.length} catégories</span>
        <button type="button" className="btn" onClick={() => setOpen(new Set(allOpen ? [] : sections.map((s) => s.kind)))}>{allOpen ? "Tout replier" : "Tout déplier"}</button>
      </div>
      <div className="stack">
        {sections.map((s, i) => <CategoryBlock key={s.kind} section={s} open={open.has(s.kind)} onToggle={() => flip(s.kind)} style={{ "--i": i }} />)}
      </div>
    </>
  );
}
