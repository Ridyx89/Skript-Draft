"use client";
import { useCallback, useEffect, useState } from "react";

export default function Gallery({ shots }) {
  const [idx, setIdx] = useState(null);
  const close = useCallback(() => setIdx(null), []);
  const step = useCallback((d) => setIdx((i) => (i + d + shots.length) % shots.length), [shots.length]);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [idx, close, step]);

  return (
    <>
      <div className="shots">
        {shots.map((s, i) => (
          <button key={s.src} type="button" className="shot" style={{ "--i": i }} onClick={() => setIdx(i)} aria-label={`Agrandir : ${s.caption}`}>
            <img src={s.src} alt={s.alt} loading="lazy" />
            <span>{s.caption}</span>
          </button>
        ))}
      </div>
      {idx !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={shots[idx].caption} onClick={close}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={shots[idx].src} alt={shots[idx].alt} />
            <figcaption>{shots[idx].caption} <span className="muted">{idx + 1} / {shots.length}</span></figcaption>
          </figure>
          {shots.length > 1 && <button type="button" className="lb-btn prev" aria-label="Précédente" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>}
          {shots.length > 1 && <button type="button" className="lb-btn next" aria-label="Suivante" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>}
          <button type="button" className="lb-btn close" aria-label="Fermer" onClick={close}>×</button>
        </div>
      )}
    </>
  );
}
