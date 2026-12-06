import Link from "next/link";
import { redirect } from "next/navigation";
import Flash from "@/components/Flash";
import PasswordInput from "@/components/PasswordInput";
import Pill, { bugTone, roleTone, severityTone } from "@/components/Pill";
import TextBlock from "@/components/TextBlock";
import {
  applyBetaAction,
  changePasswordAction,
  logoutAction,
  revokeBetaAction,
  submitBugReportAction,
  updateProfileAction,
} from "@/app/actions";
import { getBetaVersions, getPublicVersions } from "@/lib/app-data";
import { badgeLabel } from "@/lib/badges";
import { getCurrentProfile, getCurrentUser, rest, type BugReport, type Changelog } from "@/lib/supabase";
import { BUG_STATUS_LABEL, RELEASE_TYPE_LABEL, ROLE_LABEL, SEVERITY_LABEL, betaRetryDate, first, fmtDate, fmtDateTime } from "@/lib/format";

export const metadata = { title: "Mon espace" };
export const dynamic = "force-dynamic";

type SP = Promise<Record<string, string | string[] | undefined>>;

function BugForm({ channel, versions, windowsSetup }: { channel: "stable" | "beta"; versions: string[]; windowsSetup: string }) {
  if (versions.length === 0) {
    return <p className="muted">Aucune version {channel === "beta" ? "bêta" : "publique"} disponible pour l’instant : le signalement est impossible.</p>;
  }
  return (
    <form action={submitBugReportAction} className="ac-form">
      <input type="hidden" name="channel" value={channel} />
      <div className="ac-row-split">
        <label className="ac-field">
          <span>Titre</span>
          <input className="ac-input" name="title" minLength={4} maxLength={140} required />
        </label>
        <label className="ac-field">
          <span>Sévérité</span>
          <select className="ac-input" name="severity" defaultValue="normal">
            <option value="low">Faible</option>
            <option value="normal">Normale</option>
            <option value="critical">Critique</option>
          </select>
        </label>
        <label className="ac-field">
          <span>Version de l’application</span>
          <select className="ac-input" name="app_version" required defaultValue="">
            <option value="" disabled>Choisir une version…</option>
            {versions.map((v) => <option key={v} value={v}>v{v}</option>)}
          </select>
        </label>
        <label className="ac-field">
          <span>Version de Windows</span>
          <input className="ac-input" name="windows_version" maxLength={200} defaultValue={windowsSetup} placeholder="Windows 11 24H2" />
        </label>
      </div>
      <label className="ac-field">
        <span>Description (étapes pour reproduire, résultat attendu, résultat obtenu)</span>
        <textarea className="ac-input" name="description" minLength={15} maxLength={4000} required />
      </label>
      <div><button type="submit" className="btn btn-primary">Envoyer le rapport</button></div>
    </form>
  );
}

export default async function DashboardPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const profile = await getCurrentProfile();
  if (!profile) {
    const user = await getCurrentUser();
    if (!user) redirect("/login?error=" + encodeURIComponent("Connecte-toi pour accéder à ton espace."));
    const probe = await rest(`/profiles?id=eq.${user.id}&select=id`);
    return (
      <div className="ac-wrap page-in">
        <section className="panel">
          <h1>Profil introuvable</h1>
          <p className="muted">Ton compte existe, mais son profil n’a pas pu être chargé. Envoie-moi le détail technique ci-dessous.</p>
          <p className="ac-alert err" style={{ wordBreak: "break-word" }}>
            Compte : {user.email} ({user.id})<br />
            Lecture de la table profiles : HTTP {probe.status} — {probe.error ?? "requête réussie mais aucune ligne pour cet identifiant"}
          </p>
          <form action={logoutAction}><button type="submit" className="btn">Se déconnecter</button></form>
        </section>
      </div>
    );
  }

  const isVip = profile.role === "beta" || profile.role === "admin";
  const retry = betaRetryDate(profile.beta_rejected_at);
  const canApply = profile.role === "user" && (profile.beta_status === "none" || (profile.beta_status === "rejected" && !retry));

  const [betaRes, bugsRes, publicVersions, betaVersions] = await Promise.all([
    isVip
      ? rest<Changelog[]>("/changelogs?channel=eq.beta&is_published=eq.true&order=published_at.desc&limit=20")
      : Promise.resolve(null),
    rest<BugReport[]>(`/bug_reports?user_id=eq.${profile.id}&order=created_at.desc`),
    getPublicVersions(),
    isVip ? getBetaVersions() : Promise.resolve([] as string[]),
  ]);
  const betaChangelogs = betaRes?.data ?? [];
  const bugs = bugsRes.data ?? [];

  return (
    <div className="ac-wrap page-in">
      <Flash ok={first(sp.ok)} error={first(sp.error)} />

      {/* ---------------- Profil & statut ---------------- */}
      <section className="panel" id="profil">
        <div className="ac-head">
          <div className="grow">
            <h1>{profile.username ?? "Membre"}</h1>
            <p className="muted">{profile.email}</p>
            <div className="ac-badges">
              <Pill tone={roleTone[profile.role]}>{ROLE_LABEL[profile.role]}</Pill>
              {profile.badge_title && <Pill tone="warn">{badgeLabel(profile.badge_title)}</Pill>}
              <span className="muted small">Membre depuis le {fmtDate(profile.created_at)}</span>
            </div>
          </div>
          <div className="ac-actions">
            {profile.role === "admin" && <Link className="btn btn-primary" href="/admin">Panel admin</Link>}
            <form action={logoutAction}><button type="submit" className="btn">Se déconnecter</button></form>
          </div>
        </div>

        <form action={updateProfileAction} className="ac-form row" style={{ marginTop: "1rem" }}>
          <label className="ac-field">
            <span>Pseudo</span>
            <input className="ac-input" name="username" defaultValue={profile.username ?? ""} minLength={3} maxLength={24} required />
          </label>
          <label className="ac-field">
            <span>Configuration PC / Windows</span>
            <input className="ac-input" name="windows_setup" defaultValue={profile.windows_setup ?? ""} maxLength={200} placeholder="Windows 11 24H2 - RTX 4070" />
          </label>
          <button type="submit" className="btn btn-primary">Enregistrer</button>
        </form>
      </section>

      {/* ---------------- Sécurité ---------------- */}
      <section className="ac-card" id="securite">
        <h2>Changer mon mot de passe</h2>
        <form action={changePasswordAction} className="ac-form row">
          <label className="ac-field">
            <span>Mot de passe actuel</span>
            <PasswordInput name="current_password" autoComplete="current-password" required />
          </label>
          <label className="ac-field">
            <span>Nouveau (8 caractères min.)</span>
            <PasswordInput name="new_password" minLength={8} autoComplete="new-password" required />
          </label>
          <label className="ac-field">
            <span>Confirmer le nouveau</span>
            <PasswordInput name="confirm_password" minLength={8} autoComplete="new-password" required />
          </label>
          <button type="submit" className="btn btn-primary">Modifier</button>
        </form>
      </section>

      {/* ---------------- Programme Bêta ---------------- */}
      <section className={`ac-card${isVip ? " vip" : ""}`} id="beta">
        <h2>Programme Bêta-Testeur</h2>

        {canApply && (
          <>
            <p className="muted">Teste les versions en avant-première et aide à les améliorer. Dis-nous pourquoi tu veux participer.</p>
            {profile.beta_status === "rejected" && (
              <p className="muted small">Ta précédente candidature avait été refusée : tu peux de nouveau postuler.</p>
            )}
            <form action={applyBetaAction} className="ac-form">
              <label className="ac-field">
                <span>Ta motivation</span>
                <textarea className="ac-input" name="motivation" minLength={20} maxLength={2000} required placeholder="Ce que tu utilises dans Skript Draft, ce que tu aimerais tester…" />
              </label>
              <button type="submit" className="btn btn-primary">Postuler au programme Bêta</button>
            </form>
          </>
        )}

        {profile.beta_status === "pending" && (
          <p className="ac-alert ok" role="status">⏳ Candidature en cours d’examen par l’administrateur. Tu recevras une réponse par e-mail.</p>
        )}

        {profile.role === "user" && profile.beta_status === "rejected" && retry && (
          <p className="ac-alert err" role="status">
            Ta candidature a été refusée. Tu pourras postuler à nouveau à partir du {fmtDate(retry.toISOString())}.
          </p>
        )}

        {isVip && (
          <>
            <p className="muted">Zone VIP : versions bêta exclusives et notes de version. Merci de ne pas partager ces liens.</p>
            {betaChangelogs.length === 0 ? (
              <p className="muted">Aucune version bêta publiée pour l’instant.</p>
            ) : (
              <div className="ac-list">
                {betaChangelogs.map((v) => (
                  <article key={v.id} className="ac-item">
                    <div className="ac-meta">
                      <Pill tone="violet">v{v.version}</Pill>
                      <Pill>{RELEASE_TYPE_LABEL[v.release_type]}</Pill>
                      <span>{fmtDate(v.published_at)}</span>
                    </div>
                    <h3>{v.title}</h3>
                    <TextBlock text={v.content} />
                    {v.download_url && (
                      <div className="ac-actions">
                        <a className="btn btn-primary" href={v.download_url} rel="noopener noreferrer">Télécharger le .exe</a>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}

            <div id="beta-bugs" style={{ marginTop: "1.2rem" }}>
              <h3>Signaler un bug de la bêta</h3>
              <p className="muted small">Seules les versions bêta publiées sont proposées.</p>
              <BugForm channel="beta" versions={betaVersions} windowsSetup={profile.windows_setup ?? ""} />
            </div>

            {profile.role === "beta" && (
              <details className="ac-revoke" style={{ marginTop: "1.2rem" }}>
                <summary>Révoquer mon titre de bêta-testeur</summary>
                <p className="muted small">Tu perdras l’accès aux versions bêta. Tu pourras postuler à nouveau plus tard.</p>
                <form action={revokeBetaAction}>
                  <button type="submit" className="btn ac-btn-danger">Confirmer la révocation</button>
                </form>
              </details>
            )}
          </>
        )}
      </section>

      {/* ---------------- Rapport de bug ---------------- */}
      <section className="ac-card" id="bugs">
        <h2>Signaler un bug</h2>
        <p className="muted small">Seules les versions publiées publiquement sont proposées.</p>
        <BugForm channel="stable" versions={publicVersions} windowsSetup={profile.windows_setup ?? ""} />

        <h3 style={{ marginTop: "1.4rem" }}>Mes rapports ({bugs.length})</h3>
        {bugs.length === 0 ? (
          <p className="muted">Tu n’as encore signalé aucun bug.</p>
        ) : (
          <div className="ac-list">
            {bugs.map((b) => (
              <article key={b.id} className={`ac-item${b.severity === "critical" && b.status !== "closed" && b.status !== "resolved" ? " hot" : ""}`}>
                <div className="ac-meta">
                  <Pill tone={bugTone[b.status]}>{BUG_STATUS_LABEL[b.status]}</Pill>
                  <Pill tone={severityTone[b.severity]}>{SEVERITY_LABEL[b.severity]}</Pill>
                  {b.channel === "beta" && <Pill tone="violet">Bêta</Pill>}
                  {b.app_version && <span>v{b.app_version}</span>}
                  {b.windows_version && <span>{b.windows_version}</span>}
                  <span>{fmtDateTime(b.created_at)}</span>
                </div>
                <h4>{b.title}</h4>
                <p className="ac-quote">{b.description}</p>
                {b.admin_note && (
                  <p className="ac-note"><b>Réponse de l’administrateur :</b>{"\n"}{b.admin_note}</p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
