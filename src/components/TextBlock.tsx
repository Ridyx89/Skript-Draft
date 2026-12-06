import type { ReactNode } from "react";

// Rend un texte brut simple : « ## Titre » → sous-titre, « - élément » → puce, le reste → paragraphe.
// Tout est échappé par React : aucun HTML n'est interprété.
export default function TextBlock({ text }: { text: string | null | undefined }) {
  if (!text) return null;
  const nodes: ReactNode[] = [];
  let bullets: string[] = [];
  const flush = (key: string) => {
    if (bullets.length) {
      nodes.push(<ul className="ticks" key={`ul-${key}`}>{bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>);
      bullets = [];
    }
  };
  text.split(/\r?\n/).forEach((raw, i) => {
    const line = raw.trim();
    if (/^[-*•]\s+/.test(line)) {
      bullets.push(line.replace(/^[-*•]\s+/, ""));
      return;
    }
    flush(String(i));
    if (!line) return;
    if (line.startsWith("## ")) nodes.push(<h4 className="ac-sub" key={i}>{line.slice(3)}</h4>);
    else nodes.push(<p key={i}>{line}</p>);
  });
  flush("end");
  return <div className="ac-text">{nodes}</div>;
}
