import { logiciels } from "../../data/logiciels";

export default async function PresentationPage({ params }) {
  const { slug } = await params;
  const app = logiciels[slug];

  return (
    <div className="glass-panel p-6 leading-relaxed whitespace-pre-line text-sm" style={{ color: "var(--text-2)" }}>
      {app.presentation}
    </div>
  );
}
