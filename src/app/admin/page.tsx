import Link from "next/link";
import { redirect } from "next/navigation";
import Flash from "@/components/Flash";
import Pill, { bugTone, featureTone, roleTone, severityTone } from "@/components/Pill";
import {
  createChangelogAction,
  createNewsAction,
  deleteBugAction,
  deleteChangelogAction,
  deleteFeatureRequestAction,
  deleteNewsAction,
  reviewBetaApplicationAction,
  updateBugAction,
  updateChangelogAction,
  updateFeatureStatusAction,
  updateMemberAction,
} from "@/app/actions";
import {
  getCurrentProfile,
  rest,
  supabaseCount,
  type BugReport,
  type Changelog,
  type FeatureRequest,
  type NewsItem,
  type Profile,
} from "@/lib/supabase";
import {
  BUG_STATUS_LABEL,
  FEATURE_STATUS_LABEL,
  RELEASE_TYPE_LABEL,
  ROLE_LABEL,
  SEVERITY_LABEL,
  first,
  fmtDate,
  fmtDateTime,
  toInputDateTime,
} from "@/lib/format";
import { BADGES, badgeLabel } from "@/lib/badges";

export const dynamic = "force-dynamic";

type SP = Promise<Record<string, string | string[] | undefined>>;

const TABS = [
  ["members", "Candidatures & membres"],
  ["changelogs", "Changelogs"],
  ["news", "Actualités"],
  ["bugs", "Bugs"],
  ["ideas", "Boîte à idées"],
] as const;
type TabKey = (typeof TABS)[number][0];

export default async function AdminPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const me = await getCurrentProfile();
  if (!me) redirect("/login?error=" + encodeURIComponent("Connecte-toi pour continuer."));
  if (me.role !== "admin") redirect("/dashboard");

  const requested = first(sp.tab);
  const tab: TabKey = TABS.some(([k]) => k === requested) ? (requested as TabKey) : "members";

  const [members, openBugs, pending, ideas] = await Promise.all([
    supabaseCount("/profiles"),
    supabaseCount("/bug_reports?status=eq.open"),
    supabaseCount("/profiles?beta_status=eq.pending"),
    supabaseCount("/feature_requests"),
  ]);

  return (
    <>
      <Flash ok={first(sp.ok)} error={first(sp.error)} />

      <div className="ac-stats">
        <div className="ac-stat"><b>{members}</b><span>Inscrits</span></div>
        <div className="ac-stat"><b>{openBugs}</b><span>Bugs ouverts</span></div>
        <div className="ac-stat"><b>{pending}</b><span>Candidatures Bêta en attente</span></div>
        <div className="ac-stat"><b>{ideas}</b><span>Idées proposées</span></div>
      </div>

      <nav className="ac-tabs" aria-label="Sections d’administration">
        {TABS.map(([key, label]) => (
          <Link key={key} href={`/admin?tab=${key}`} className={`ac-tab${tab === key ? " on" : ""}`} aria-current={tab === key ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>

      {tab === "members" && <MembersTab meId={me.id} />}
      {tab === "changelogs" && <ChangelogsTab />}
      {tab === "news" && <NewsTab />}
      {tab === "bugs" && <BugsTab />}
      {tab === "ideas" && <IdeasTab />}
    </>
  );
}

// ---------------------------------------------------------------------------
// 1. Candidatures Bêta & membres
// ---------------------------------------------------------------------------
async function MembersTab({ meId }: { meId: string }) {
  const [pendingRes, membersRes] = await Promise.all([
    rest<Profile[]>("/profiles?beta_status=eq.pending&order=created_at.asc"),
    rest<Profile[]>("/profiles?order=created_at.desc&limit=300"),
  ]);
  const pending = pendingRes.data ?? [];
  const members = membersRes.data ?? [];

  return (
    <>
      <section className="ac-card">
        <h2>Candidatures Bêta en attente ({pending.length})</h2>
        {pending.length === 0 ? (
          <p className="muted">Aucune candidature à examiner.</p>
        ) : (
          <div className="ac-list">
            {pending.map((p) => (
              <article key={p.id} className="ac-item">
                <div className="ac-meta">
                  <b>{p.username}</b>
                  <span>{p.email}</span>
                  <span>{p.windows_setup || "Configuration non renseignée"}</span>
                  <span>Inscrit le {fmtDate(p.created_at)}</span>
                </div>
                <p className="ac-quote">{p.beta_motivation}</p>
                <div className="ac-actions">
                  <form action={reviewBetaApplicationAction}>
                    <input type="hidden" name="user_id" value={p.id} />
                    <input type="hidden" name="decision" value="approve" />
                    <button type="submit" className="btn btn-primary">Accepter</button>
                  </form>
                  <form action={reviewBetaApplicationAction}>
                    <input type="hidden" name="user_id" value={p.id} />
                    <input type="hidden" name="decision" value="reject" />
                    <button type="submit" className="btn ac-btn-danger">Refuser</button>
                  </form>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="ac-card">
        <h2>Membres ({members.length})</h2>
        <div className="ac-list">
          {members.map((m) => (
            <article key={m.id} className="ac-item">
              <div className="ac-meta">
                <b>{m.username}</b>
                <span>{m.email}</span>
                <Pill tone={roleTone[m.role]}>{ROLE_LABEL[m.role]}</Pill>
                {m.badge_title && <Pill tone="warn">{badgeLabel(m.badge_title)}</Pill>}
                <span>{fmtDate(m.created_at)}</span>
              </div>
              <form action={updateMemberAction} className="ac-row-split">
                <input type="hidden" name="user_id" value={m.id} />
                <label className="ac-field">
                  <span>Badge</span>
                  <select className="ac-input" name="badge_title" defaultValue={m.badge_title ?? ""}>
                    <option value="">Aucun badge</option>
                    {BADGES.map((b) => <option key={b.label} value={b.label}>{b.emoji} {b.label}</option>)}
                  </select>
                </label>
                <label className="ac-field">
                  <span>Rôle</span>
                  <select className="ac-input" name="role" defaultValue={m.role} disabled={m.id === meId}>
                    <option value="user">Membre</option>
                    <option value="beta">Bêta-Testeur</option>
                    <option value="admin">Admin</option>
                  </select>
                  {m.id === meId && <input type="hidden" name="role" value={m.role} />}
                </label>
                <button type="submit" className="btn">Enregistrer</button>
              </form>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

// ---------------------------------------------------------------------------
// 2. Changelogs (stable & bêta)
// ---------------------------------------------------------------------------
async function ChangelogsTab() {
  const res = await rest<Changelog[]>("/changelogs?order=published_at.desc&limit=100");
  const items = res.data ?? [];
  return (
    <>
      <section className="ac-card">
        <h2>Publier une version</h2>
        <form action={createChangelogAction} className="ac-form">
          <div className="ac-row-split">
            <label className="ac-field"><span>Version</span><input className="ac-input" name="version" placeholder="1.4.0" maxLength={30} required /></label>
            <label className="ac-field"><span>Titre</span><input className="ac-input" name="title" maxLength={140} required /></label>
            <label className="ac-field">
              <span>Type</span>
              <select className="ac-input" name="release_type" defaultValue="minor">
                <option value="major">Majeure</option>
                <option value="minor">Mineure</option>
                <option value="patch">Correctif</option>
                <option value="hotfix">Hotfix</option>
                <option value="beta">Bêta</option>
              </select>
            </label>
            <label className="ac-field">
              <span>Canal</span>
              <select className="ac-input" name="channel" defaultValue="stable">
                <option value="stable">Stable (public)</option>
                <option value="beta">Bêta (réservé aux bêta-testeurs)</option>
              </select>
            </label>
            <label className="ac-field"><span>Date de publication (facultatif)</span><input className="ac-input" type="datetime-local" name="published_at" /></label>
            <label className="ac-field"><span>URL du .exe</span><input className="ac-input" type="url" name="download_url" placeholder="https://github.com/…/Setup.exe" maxLength={500} /></label>
          </div>
          <label className="ac-field">
            <span>Contenu (« ## Titre » pour un sous-titre, « - » pour une puce)</span>
            <textarea className="ac-input" name="content" maxLength={10000} placeholder={"## Nouveautés\n- Palette de commandes\n## Corrections\n- Correction du PDF"} />
          </label>
          <div><button type="submit" className="btn btn-primary">Publier</button></div>
        </form>
      </section>

      <section className="ac-card">
        <h2>Versions publiées ({items.length})</h2>
        {items.length === 0 ? <p className="muted">Aucune version pour l’instant.</p> : (
          <div className="ac-list">
            {items.map((c) => (
              <article key={c.id} className="ac-item">
                <div className="ac-meta">
                  <Pill tone={c.channel === "beta" ? "violet" : "ok"}>{c.channel === "beta" ? "Bêta" : "Stable"}</Pill>
                  <Pill>{RELEASE_TYPE_LABEL[c.release_type]}</Pill>
                  <b>v{c.version}</b>
                  {!c.is_published && <Pill tone="warn">Brouillon</Pill>}
                  <span>{fmtDateTime(c.published_at)}</span>
                </div>
                <h4>{c.title}</h4>
                {c.download_url && <p className="muted small" style={{ wordBreak: "break-all" }}>{c.download_url}</p>}
                <details className="ac-edit">
                  <summary>Modifier cette version</summary>
                  <EditChangelogForm c={c} />
                </details>
                <form action={deleteChangelogAction}>
                  <input type="hidden" name="id" value={c.id} />
                  <button type="submit" className="btn ac-btn-danger">Supprimer</button>
                </form>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

// ---------------------------------------------------------------------------
// 3. Actualités
// ---------------------------------------------------------------------------
async function NewsTab() {
  const res = await rest<NewsItem[]>("/news?order=published_at.desc&limit=100");
  const items = res.data ?? [];
  return (
    <>
      <section className="ac-card">
        <h2>Publier une actualité</h2>
        <form action={createNewsAction} className="ac-form">
          <div className="ac-row-split">
            <label className="ac-field"><span>Titre</span><input className="ac-input" name="title" maxLength={160} required /></label>
            <label className="ac-field"><span>Slug (vide = généré depuis le titre)</span><input className="ac-input" name="slug" maxLength={100} placeholder="ma-super-actu" /></label>
          </div>
          <label className="ac-field"><span>Résumé</span><input className="ac-input" name="summary" maxLength={400} /></label>
          <label className="ac-field"><span>Contenu</span><textarea className="ac-input" name="content" maxLength={20000} /></label>
          <div><button type="submit" className="btn btn-primary">Publier</button></div>
        </form>
      </section>

      <section className="ac-card">
        <h2>Actualités ({items.length})</h2>
        {items.length === 0 ? <p className="muted">Aucune actualité.</p> : (
          <div className="ac-list">
            {items.map((n) => (
              <article key={n.id} className="ac-item">
                <div className="ac-meta"><b>{n.title}</b><span>/{n.slug}</span><span>{fmtDate(n.published_at)}</span></div>
                {n.summary && <p className="muted">{n.summary}</p>}
                <form action={deleteNewsAction}>
                  <input type="hidden" name="id" value={n.id} />
                  <button type="submit" className="btn ac-btn-danger">Supprimer</button>
                </form>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

// ---------------------------------------------------------------------------
// 4. Gestion des bugs
// ---------------------------------------------------------------------------
async function BugsTab() {
  const res = await rest<BugReport[]>("/bug_reports?select=*,profiles(username,email)&order=created_at.desc&limit=300");
  const rank = { critical: 0, normal: 1, low: 2 } as const;
  const active = (b: BugReport) => (b.status === "open" || b.status === "in_progress" ? 0 : 1);
  const bugs = [...(res.data ?? [])].sort(
    (a, b) => active(a) - active(b) || rank[a.severity] - rank[b.severity] || Date.parse(b.created_at) - Date.parse(a.created_at),
  );

  return (
    <section className="ac-card">
      <h2>Rapports de bugs ({bugs.length})</h2>
      <p className="muted small">Triés : bugs actifs d’abord, puis par sévérité, puis par date.</p>
      {bugs.length === 0 ? <p className="muted">Aucun bug signalé.</p> : (
        <div className="ac-list">
          {bugs.map((b) => (
            <article key={b.id} className={`ac-item${b.severity === "critical" && active(b) === 0 ? " hot" : ""}`}>
              <div className="ac-meta">
                <Pill tone={bugTone[b.status]}>{BUG_STATUS_LABEL[b.status]}</Pill>
                <Pill tone={severityTone[b.severity]}>{SEVERITY_LABEL[b.severity]}</Pill>
                {b.channel === "beta" && <Pill tone="violet">Bêta</Pill>}
                <b>{b.profiles?.username ?? "?"}</b>
                <span>{b.profiles?.email}</span>
                {b.app_version && <span>v{b.app_version}</span>}
                {b.windows_version && <span>{b.windows_version}</span>}
                <span>{fmtDateTime(b.created_at)}</span>
              </div>
              <h4>{b.title}</h4>
              <p className="ac-quote">{b.description}</p>
              <form action={updateBugAction} className="ac-form">
                <input type="hidden" name="id" value={b.id} />
                <div className="ac-row-split">
                  <label className="ac-field">
                    <span>Statut</span>
                    <select className="ac-input" name="status" defaultValue={b.status}>
                      <option value="open">Ouvert</option>
                      <option value="in_progress">En cours</option>
                      <option value="resolved">Résolu</option>
                      <option value="closed">Fermé</option>
                    </select>
                  </label>
                </div>
                <label className="ac-field">
                  <span>Note visible par le membre</span>
                  <textarea className="ac-input" name="admin_note" defaultValue={b.admin_note ?? ""} maxLength={2000} style={{ minHeight: 70 }} />
                </label>
                <div><button type="submit" className="btn btn-primary">Enregistrer</button></div>
              </form>
              <details className="ac-revoke">
                <summary>Supprimer ce bug</summary>
                <p className="muted small">Suppression définitive : le membre ne verra plus ce rapport.</p>
                <form action={deleteBugAction}>
                  <input type="hidden" name="id" value={b.id} />
                  <button type="submit" className="btn ac-btn-danger">Confirmer la suppression</button>
                </form>
              </details>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// 5. Boîte à idées
// ---------------------------------------------------------------------------
async function IdeasTab() {
  const res = await rest<FeatureRequest[]>("/feature_requests?order=votes_count.desc,created_at.desc&limit=300");
  const ideas = res.data ?? [];
  return (
    <section className="ac-card">
      <h2>Idées de la communauté ({ideas.length})</h2>
      {ideas.length === 0 ? <p className="muted">Aucune idée proposée.</p> : (
        <div className="ac-list">
          {ideas.map((f) => (
            <article key={f.id} className="ac-item">
              <div className="ac-meta">
                <Pill tone={featureTone[f.status]}>{FEATURE_STATUS_LABEL[f.status]}</Pill>
                <b>▲ {f.votes_count}</b>
                <span>{fmtDate(f.created_at)}</span>
              </div>
              <h4>{f.title}</h4>
              {f.description && <p className="muted" style={{ whiteSpace: "pre-wrap" }}>{f.description}</p>}
              <form action={updateFeatureStatusAction} className="ac-actions">
                <input type="hidden" name="id" value={f.id} />
                <select className="ac-input" name="status" defaultValue={f.status} style={{ width: "auto" }} aria-label="Statut de l’idée">
                  <option value="under_review">À l’étude</option>
                  <option value="planned">Planifié</option>
                  <option value="in_progress">En cours</option>
                  <option value="completed">Terminé</option>
                  <option value="declined">Refusé</option>
                </select>
                <button type="submit" className="btn">Mettre à jour</button>
              </form>
              <form action={deleteFeatureRequestAction}>
                <input type="hidden" name="id" value={f.id} />
                <button type="submit" className="btn ac-btn-danger">Supprimer du fil</button>
              </form>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Formulaire de modification d'une version publiée
// ---------------------------------------------------------------------------
function EditChangelogForm({ c }: { c: Changelog }) {
  return (
    <form action={updateChangelogAction} className="ac-form" style={{ marginTop: ".6rem" }}>
      <input type="hidden" name="id" value={c.id} />
      <div className="ac-row-split">
        <label className="ac-field"><span>Version</span><input className="ac-input" name="version" defaultValue={c.version} maxLength={30} required /></label>
        <label className="ac-field"><span>Titre</span><input className="ac-input" name="title" defaultValue={c.title} maxLength={140} required /></label>
        <label className="ac-field">
          <span>Type</span>
          <select className="ac-input" name="release_type" defaultValue={c.release_type}>
            <option value="major">Majeure</option>
            <option value="minor">Mineure</option>
            <option value="patch">Correctif</option>
            <option value="hotfix">Hotfix</option>
            <option value="beta">Bêta</option>
          </select>
        </label>
        <label className="ac-field">
          <span>Canal</span>
          <select className="ac-input" name="channel" defaultValue={c.channel}>
            <option value="stable">Stable (public)</option>
            <option value="beta">Bêta (réservé aux bêta-testeurs)</option>
          </select>
        </label>
        <label className="ac-field"><span>Date de publication</span><input className="ac-input" type="datetime-local" name="published_at" defaultValue={toInputDateTime(c.published_at)} /></label>
        <label className="ac-field"><span>URL du .exe</span><input className="ac-input" type="url" name="download_url" defaultValue={c.download_url ?? ""} maxLength={500} /></label>
      </div>
      <label className="ac-field">
        <span>Contenu</span>
        <textarea className="ac-input" name="content" defaultValue={c.content ?? ""} maxLength={10000} />
      </label>
      <label className="ac-check"><input type="checkbox" name="is_published" defaultChecked={c.is_published} /> Publiée (décoche pour la masquer sans la supprimer)</label>
      <div><button type="submit" className="btn btn-primary">Enregistrer les modifications</button></div>
    </form>
  );
}
