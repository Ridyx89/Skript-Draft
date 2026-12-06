"use client";
import { useCallback, useEffect, useState } from "react";

export default function Gallery({ shots }) {
  // i : image affichée · prev : image qui sort · dir : 1 = vers l'avant, -1 = vers l'arrière
  const [v, setV] = useState({ i: null, prev: null, dir: 1, moved: false });
  const n = shots.length;
  const close = useCallback(() => setV({ i: null, prev: null, dir: 1, moved: false }), []);
  const step = useCallback((d) => setV((s) => ({ i: (s.i + d + n) % n, prev: s.i, dir: d, moved: true })), [n]);

  useEffect(() => {
    if (v.prev === null) return;
    const t = setTimeout(() => setV((s) => ({ ...s, prev: null })), 480);
    return () => clearTimeout(t);
  }, [v.i, v.prev]);

  useEffect(() => {
    if (v.i === null) return;
    const onKey = (e) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [v.i === null, close, step]);

  const cur = v.i !== null ? shots[v.i] : null;
  return (
    <>
      <div className="shots">
        {shots.map((s, i) => (
          <button key={s.src} type="button" className="shot" style={{ "--i": i }} onClick={() => setV({ i, prev: null, dir: 1, moved: false })} aria-label={`Agrandir : ${s.caption}`}>
            <img src={s.src} alt={s.alt} loading="lazy" />
            <span>{s.caption}</span>
          </button>
        ))}
      </div>
      {cur && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={cur.caption} onClick={close}>
          <figure onClick={(e) => e.stopPropagation()}>
            <div className="lb-stage">
              {v.prev !== null && <img key={`out-${v.prev}-${v.i}`} className={`lb-img ${v.dir > 0 ? "out-left" : "out-right"}`} src={shots[v.prev].src} alt="" aria-hidden="true" />}
              <img key={v.i} className={`lb-img${v.moved ? (v.dir > 0 ? " in-right" : " in-left") : ""}`} src={cur.src} alt={cur.alt} />
            </div>
            <figcaption key={`c${v.i}`}>{cur.caption} <span className="muted">{v.i + 1} / {n}</span></figcaption>
          </figure>
          {n > 1 && <button type="button" className="lb-btn prev" aria-label="Précédente" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>}
          {n > 1 && <button type="button" className="lb-btn next" aria-label="Suivante" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>}
          <button type="button" className="lb-btn close" aria-label="Fermer" onClick={close}>×</button>
        </div>
      )}
    </>
  );
}
