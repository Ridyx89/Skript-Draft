import TextBlock from "@/components/TextBlock";
import { rest, type NewsItem } from "@/lib/supabase";
import { fmtDate } from "@/lib/format";

export const metadata = { title: "Actualités" };
export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const res = await rest<NewsItem[]>("/news?is_published=eq.true&order=published_at.desc&limit=100");
  const items = res.data ?? [];

  return (
    <div className="ac-wrap page-in">
      <section className="panel ac-head">
        <div className="grow">
          <h1>Actualités</h1>
          <p className="muted">Les dernières nouvelles de Skript Draft.</p>
        </div>
      </section>

      {items.length === 0 ? (
        <p className="muted">Aucune actualité pour l’instant.</p>
      ) : (
        <div className="ac-list">
          {items.map((n) => (
            <article key={n.id} id={n.slug} className="ac-item">
              <div className="ac-meta"><span>{fmtDate(n.published_at)}</span></div>
              <h2 style={{ margin: 0 }}>{n.title}</h2>
              {n.summary && <p className="lead">{n.summary}</p>}
              {n.content && (
                <details>
                  <summary style={{ cursor: "pointer", fontWeight: 600 }}>Lire la suite</summary>
                  <TextBlock text={n.content} />
                </details>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
