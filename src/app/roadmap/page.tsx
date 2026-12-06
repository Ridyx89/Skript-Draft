import Link from "next/link";
import Flash from "@/components/Flash";
import Pill, { featureTone } from "@/components/Pill";
import { createFeatureRequestAction, toggleFeatureVoteAction } from "@/app/actions";
import { getCurrentProfile, rest, type FeatureRequest } from "@/lib/supabase";
import { FEATURE_STATUS_LABEL, first, fmtDate } from "@/lib/format";

export const metadata = { title: "Boîte à idées & feuille de route" };
export const dynamic = "force-dynamic";

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function RoadmapPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const profile = await getCurrentProfile();

  const [ideasRes, votesRes] = await Promise.all([
    rest<FeatureRequest[]>("/feature_requests?order=votes_count.desc,created_at.desc&limit=200"),
    profile ? rest<{ feature_id: string }[]>(`/feature_votes?select=feature_id&user_id=eq.${profile.id}`) : Promise.resolve(null),
  ]);
  const ideas = ideasRes.data ?? [];
  const voted = new Set((votesRes?.data ?? []).map((v) => v.feature_id));

  return (
    <div className="ac-wrap page-in">
      <section className="panel ac-head">
        <div className="grow">
          <h1>Boîte à idées &amp; feuille de route</h1>
          <p className="muted">Propose des fonctionnalités et vote pour celles que tu veux voir arriver en premier.</p>
        </div>
      </section>

      <Flash ok={first(sp.ok)} error={first(sp.error)} />

      <section className="ac-card">
        <h2>Proposer une idée</h2>
        {profile ? (
          <form action={createFeatureRequestAction} className="ac-form">
            <label className="ac-field"><span>Titre</span><input className="ac-input" name="title" minLength={4} maxLength={120} required /></label>
            <label className="ac-field"><span>Description (facultatif)</span><textarea className="ac-input" name="description" maxLength={2000} style={{ minHeight: 80 }} /></label>
            <div><button type="submit" className="btn btn-primary">Proposer</button></div>
          </form>
        ) : (
          <p className="muted"><Link href="/login?next=/roadmap">Connecte-toi</Link> pour proposer une idée ou voter.</p>
        )}
      </section>

      <section>
        <h2 className="sec-title">Idées ({ideas.length})</h2>
        {ideas.length === 0 ? (
          <p className="muted">Aucune idée pour l’instant : lance-toi !</p>
        ) : (
          <div className="ac-list">
            {ideas.map((f) => {
              const mine = voted.has(f.id);
              return (
                <article key={f.id} id={`idee-${f.id}`} className="ac-item ac-idea">
                  {profile ? (
                    <form action={toggleFeatureVoteAction}>
                      <input type="hidden" name="feature_id" value={f.id} />
                      <button type="submit" className={`ac-vote${mine ? " on" : ""}`} aria-pressed={mine} aria-label={mine ? "Retirer mon vote" : "Voter pour cette idée"}>
                        <span aria-hidden="true">▲</span><b>{f.votes_count}</b><small>{mine ? "voté" : "voter"}</small>
                      </button>
                    </form>
                  ) : (
                    <Link href="/login?next=/roadmap" className="ac-vote" aria-label="Se connecter pour voter">
                      <span aria-hidden="true">▲</span><b>{f.votes_count}</b><small>voter</small>
                    </Link>
                  )}
                  <div className="grow">
                    <div className="ac-meta">
                      <Pill tone={featureTone[f.status]}>{FEATURE_STATUS_LABEL[f.status]}</Pill>
                      <span>{fmtDate(f.created_at)}</span>
                    </div>
                    <h3 style={{ margin: 0 }}>{f.title}</h3>
                    {f.description && <p className="muted" style={{ whiteSpace: "pre-wrap", margin: 0 }}>{f.description}</p>}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
