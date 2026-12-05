"use client";
import Link from "next/link";
import { useState } from "react";

const LABELS = { nouveautes: "Nouveautés", "améliorations": "Améliorations", corrections: "Corrections" };

export default function ChangelogList({ slug, releases }) {
  const [open, setOpen] = useState(() => new Set([releases[0]?.version]));
  const toggle = (v) => setOpen((prev) => { const n = new Set(prev); n.has(v) ? n.delete(v) : n.add(v); return n; });

  return (
    <div className="stack">
      {releases.map((r, i) => {
        const isOpen = open.has(r.version);
        const cats = r.categories ? Object.entries(r.categories) : [["nouveautes", r.nouveautes || []]];
        return (
          <article key={r.version} className={`cl-entry${i === 0 ? " current" : ""}${isOpen ? " open" : ""}`}>
            <button type="button" className="cl-head" onClick={() => toggle(r.version)} aria-expanded={isOpen}>
              <span className={`badge${i === 0 ? " current-ver" : ""}`}>v{r.version}</span>
              <strong>« {r.nom} »</strong>
              <span className="muted small">{r.date}</span>
              <svg className="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </button>
            <div className="acc" inert={!isOpen}>
              <div>
                <div className="acc-in">
                  <p className="muted">{r.resume}</p>
                  {cats.map(([k, items]) => (
                    <div key={k}>
                      <h3 className="cl-cat">{LABELS[k] || k}</h3>
                      <ul className="ticks">{items.map((t, j) => <li key={j}>{t}</li>)}</ul>
                    </div>
                  ))}
                  <Link className="btn btn-primary" href={`/${slug}/archives#v${r.version}`}>Télécharger cette version</Link>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
