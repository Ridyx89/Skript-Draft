"use server";

import { redirect } from "next/navigation";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  clearSessionCookies,
  getCurrentProfile,
  getSession,
  rest,
  setSessionCookies,
  supabaseFetch,
  type AuthSession,
  type Profile,
} from "@/lib/supabase";
import { emailLayout, esc, sendEmail, siteUrl } from "@/lib/email";
import { getBetaVersions, getPublicVersions } from "@/lib/app-data";
import { isValidBadge } from "@/lib/badges";
import { betaRetryDate, fmtDate, parisLocalToISO } from "@/lib/format";

// ---------------------------------------------------------------------------
// Utilitaires internes (non exportés : un fichier "use server" n'exporte que des actions)
// ---------------------------------------------------------------------------
function go(path: string, kind: "ok" | "error", message: string): never {
  const [base, hash] = path.split("#");
  const sep = base.includes("?") ? "&" : "?";
  redirect(`${base}${sep}${kind}=${encodeURIComponent(message)}${hash ? `#${hash}` : ""}`);
}

function str(fd: FormData, key: string, max = 500): string {
  return String(fd.get(key) ?? "").trim().slice(0, max);
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isUuid = (v: string) => UUID.test(v);

function isHttpUrl(v: string): boolean {
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

function safeNext(v: string): string {
  return v.startsWith("/") && !v.startsWith("//") ? v : "/dashboard";
}

function slugify(v: string): string {
  return v
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function frAuthError(message: string | null): string {
  const m = (message ?? "").toLowerCase();
  if (m.includes("invalid login")) return "E-mail ou mot de passe incorrect.";
  if (m.includes("not confirmed")) return "Confirme d’abord ton adresse e-mail (lien reçu par mail).";
  if (m.includes("already registered") || m.includes("already been registered")) return "Un compte existe déjà avec cette adresse e-mail.";
  if (m.includes("password") && m.includes("characters")) return "Le mot de passe est trop court (8 caractères minimum).";
  if (m.includes("rate limit") || m.includes("too many")) return "Trop de tentatives. Réessaie dans quelques minutes.";
  if (m.includes("valid email") || m.includes("invalid email")) return "Adresse e-mail invalide.";
  if (m.includes("different from the old")) return "Le nouveau mot de passe doit être différent de l’ancien.";
  if (m.includes("weak") || m.includes("pwned") || m.includes("easy to guess")) return "Ce mot de passe est trop faible. Choisis-en un plus long et moins courant.";
  if (m.includes("session") && m.includes("missing")) return "Session expirée. Reconnecte-toi.";
  return message ? `Erreur : ${message}` : "Une erreur est survenue. Réessaie.";
}

function mailWarning(mail: { ok: boolean; error?: string }): string {
  if (mail.ok) return "";
  return /403|verify a domain/i.test(mail.error ?? "") ? " (e-mail non envoyé : domaine non vérifié chez Resend)" : " (e-mail non envoyé)";
}

async function requireProfile(): Promise<Profile> {
  const profile = await getCurrentProfile();
  if (!profile) return go("/login", "error", "Connecte-toi pour continuer.");
  return profile;
}

async function requireAdmin(): Promise<Profile> {
  const profile = await requireProfile();
  if (profile.role !== "admin") redirect("/dashboard");
  return profile;
}

const ROLES = ["user", "beta", "admin"] as const;
const RELEASE_TYPES = ["major", "minor", "patch", "hotfix", "beta"] as const;
const CHANNELS = ["stable", "beta"] as const;
const SEVERITIES = ["low", "normal", "critical"] as const;
const BUG_STATUSES = ["open", "in_progress", "resolved", "closed"] as const;
const FEATURE_STATUSES = ["under_review", "planned", "in_progress", "completed", "declined"] as const;

function oneOf<T extends string>(list: readonly T[], value: string): T | null {
  return (list as readonly string[]).includes(value) ? (value as T) : null;
}

// ---------------------------------------------------------------------------
// Authentification
// ---------------------------------------------------------------------------
export async function loginAction(formData: FormData): Promise<void> {
  const email = str(formData, "email", 254).toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(str(formData, "next", 200));
  if (!email || !password) return go("/login", "error", "Renseigne ton e-mail et ton mot de passe.");

  const res = await supabaseFetch<AuthSession>("/auth/v1/token?grant_type=password", {
    method: "POST",
    body: { email, password },
    anon: true,
  });
  const session = res.data;
  if (!res.ok || !session?.access_token) return go("/login", "error", frAuthError(res.error));

  await setSessionCookies(session);
  redirect(next);
}

export async function signupAction(formData: FormData): Promise<void> {
  const email = str(formData, "email", 254).toLowerCase();
  const username = str(formData, "username", 24);
  const password = String(formData.get("password") ?? "");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return go("/login?mode=signup", "error", "Adresse e-mail invalide.");
  if (username.length < 3) return go("/login?mode=signup", "error", "Le pseudo doit faire au moins 3 caractères.");
  if (password.length < 8) return go("/login?mode=signup", "error", "Le mot de passe doit faire au moins 8 caractères.");

  const res = await supabaseFetch<Partial<AuthSession>>("/auth/v1/signup", {
    method: "POST",
    body: { email, password, data: { username } },
    anon: true,
  });
  if (!res.ok) return go("/login?mode=signup", "error", frAuthError(res.error));

  const d = res.data;
  if (d?.access_token && d.refresh_token) {
    await setSessionCookies({ access_token: d.access_token, refresh_token: d.refresh_token, expires_in: d.expires_in ?? 3600 });
    redirect("/dashboard");
  }
  return go("/login", "ok", "Compte créé ! Vérifie ta boîte mail et clique sur le lien de confirmation, puis connecte-toi.");
}

export async function logoutAction(): Promise<void> {
  const session = await getSession();
  if (session) await supabaseFetch("/auth/v1/logout", { method: "POST", token: session.accessToken });
  await clearSessionCookies();
  redirect("/login?ok=" + encodeURIComponent("Tu es déconnecté."));
}

// ---------------------------------------------------------------------------
// Profil & programme Bêta
// ---------------------------------------------------------------------------
export async function updateProfileAction(formData: FormData): Promise<void> {
  const profile = await requireProfile();
  const username = str(formData, "username", 24);
  const windowsSetup = str(formData, "windows_setup", 200);
  if (username.length < 3) return go("/dashboard", "error", "Le pseudo doit faire au moins 3 caractères.");

  const res = await rest(`/profiles?id=eq.${profile.id}`, {
    method: "PATCH",
    body: { username, windows_setup: windowsSetup || null },
  });
  if (!res.ok) return go("/dashboard", "error", `Mise à jour impossible : ${res.error}`);
  revalidatePath("/dashboard");
  return go("/dashboard", "ok", "Profil mis à jour.");
}

export async function applyBetaAction(formData: FormData): Promise<void> {
  const profile = await requireProfile();
  const motivation = str(formData, "motivation", 2000);
  const retry = betaRetryDate(profile.beta_rejected_at);
  if (profile.role === "user" && profile.beta_status === "rejected" && retry) {
    return go("/dashboard#beta", "error", `Ta dernière candidature a été refusée. Tu pourras postuler à nouveau à partir du ${fmtDate(retry.toISOString())}.`);
  }
  const eligible = profile.role === "user" && (profile.beta_status === "none" || profile.beta_status === "rejected");
  if (!eligible) return go("/dashboard#beta", "error", "Tu ne peux pas postuler pour le moment.");
  if (motivation.length < 20) return go("/dashboard#beta", "error", "Explique ta motivation en au moins 20 caractères.");

  const res = await rest(`/profiles?id=eq.${profile.id}`, {
    method: "PATCH",
    body: { beta_status: "pending", beta_motivation: motivation },
  });
  if (!res.ok) return go("/dashboard#beta", "error", `Candidature impossible : ${res.error}`);

  const adminEmail = process.env.ADMIN_EMAIL;
  if (adminEmail) {
    await sendEmail({
      to: adminEmail,
      replyTo: profile.email ?? undefined,
      subject: `Nouvelle candidature Bêta : ${profile.username ?? profile.email}`,
      html: emailLayout(
        "Nouvelle candidature au programme Bêta",
        `<p><b>Pseudo :</b> ${esc(profile.username)}<br><b>E-mail :</b> ${esc(profile.email)}<br><b>Configuration :</b> ${esc(profile.windows_setup || "non renseignée")}</p>
         <p><b>Motivation :</b></p>
         <blockquote style="margin:0;padding:12px 16px;background:#f5f3ff;border-left:4px solid #7c3aed;border-radius:6px;white-space:pre-wrap">${esc(motivation)}</blockquote>
         <p><a href="${esc(siteUrl())}/admin?tab=members" style="color:#7c3aed">Examiner la candidature</a></p>`,
      ),
    });
  }
  revalidatePath("/dashboard");
  return go("/dashboard#beta", "ok", "Candidature envoyée. Tu recevras une réponse par e-mail.");
}

export async function reviewBetaApplicationAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const userId = str(formData, "user_id", 50);
  const decision = str(formData, "decision", 10);
  if (!isUuid(userId) || (decision !== "approve" && decision !== "reject")) return go("/admin?tab=members", "error", "Requête invalide.");

  const found = await rest<Profile[]>(`/profiles?id=eq.${userId}&select=*`);
  const candidate = found.data?.[0];
  if (!candidate) return go("/admin?tab=members", "error", "Candidat introuvable.");
  if (candidate.beta_status !== "pending") return go("/admin?tab=members", "error", "Cette candidature n’est plus en attente.");

  const approve = decision === "approve";
  const res = await rest(`/profiles?id=eq.${userId}`, {
    method: "PATCH",
    body: approve
      ? { role: "beta", beta_status: "approved", beta_rejected_at: null }
      : { beta_status: "rejected", beta_rejected_at: new Date().toISOString() },
  });
  if (!res.ok) return go("/admin?tab=members", "error", `Action impossible : ${res.error}`);

  let mailNote = "";
  if (candidate.email) {
    const mail = await sendEmail({
      to: candidate.email,
      subject: approve ? "Bienvenue dans le programme Bêta de Skript Draft !" : "Ta candidature au programme Bêta",
      html: emailLayout(
        approve ? "Candidature acceptée 🎉" : "Candidature non retenue",
        approve
          ? `<p>Salut ${esc(candidate.username)},</p><p>Ta candidature au programme Bêta-Testeur a été <b>acceptée</b>. Tu as maintenant accès aux versions bêta et à leurs notes dans ton espace membre.</p>
             <p><a href="${esc(siteUrl())}/dashboard#beta" style="color:#7c3aed">Ouvrir la zone Bêta-Testeur</a></p>`
          : `<p>Salut ${esc(candidate.username)},</p><p>Merci pour l’intérêt que tu portes à Skript Draft. Ta candidature au programme Bêta n’a pas été retenue pour le moment. Tu pourras postuler à nouveau dans 7 jours. Tu peux continuer à proposer des idées et à signaler des bugs depuis ton espace membre.</p>`,
      ),
    });
    mailNote = mailWarning(mail);
  }
  revalidatePath("/admin");
  return go("/admin?tab=members", "ok", (approve ? "Candidature acceptée." : "Candidature refusée.") + mailNote);
}

export async function updateMemberAction(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const userId = str(formData, "user_id", 50);
  const role = oneOf(ROLES, str(formData, "role", 10));
  const badge = str(formData, "badge_title", 60);
  if (!isUuid(userId) || !role) return go("/admin?tab=members", "error", "Requête invalide.");
  if (badge && !isValidBadge(badge)) return go("/admin?tab=members", "error", "Badge inconnu : choisis-en un dans la liste.");

  const body: Record<string, unknown> = { badge_title: badge || null };
  if (userId !== admin.id) body.role = role; // on ne peut pas se retirer ses propres droits admin
  const res = await rest(`/profiles?id=eq.${userId}`, { method: "PATCH", body });
  if (!res.ok) return go("/admin?tab=members", "error", `Mise à jour impossible : ${res.error}`);
  revalidatePath("/admin");
  return go("/admin?tab=members", "ok", "Membre mis à jour.");
}

// ---------------------------------------------------------------------------
// Rapports de bugs
// ---------------------------------------------------------------------------
export async function submitBugReportAction(formData: FormData): Promise<void> {
  const profile = await requireProfile();
  const title = str(formData, "title", 140);
  const description = str(formData, "description", 4000);
  const severity = oneOf(SEVERITIES, str(formData, "severity", 10)) ?? "normal";
  const appVersion = str(formData, "app_version", 40);
  const windowsVersion = str(formData, "windows_version", 200);
  const channel = str(formData, "channel", 10) === "beta" ? "beta" : "stable";
  const anchor = channel === "beta" ? "/dashboard#beta-bugs" : "/dashboard#bugs";
  if (channel === "beta" && profile.role !== "beta" && profile.role !== "admin") return go(anchor, "error", "Réservé aux bêta-testeurs.");
  if (title.length < 4) return go(anchor, "error", "Donne un titre au bug (4 caractères minimum).");
  if (description.length < 15) return go(anchor, "error", "Décris le bug en au moins 15 caractères.");
  const allowedVersions = channel === "beta" ? await getBetaVersions() : await getPublicVersions();
  if (!allowedVersions.includes(appVersion)) return go(anchor, "error", "Choisis une version dans la liste proposée.");

  const res = await rest(`/bug_reports`, {
    method: "POST",
    body: {
      user_id: profile.id,
      title,
      description,
      severity,
      channel,
      app_version: appVersion,
      windows_version: windowsVersion || null,
    },
  });
  if (!res.ok) return go(anchor, "error", `Envoi impossible : ${res.error}`);

  const adminEmail = process.env.ADMIN_EMAIL;
  if (adminEmail) {
    await sendEmail({
      to: adminEmail,
      replyTo: profile.email ?? undefined,
      subject: `[${channel === "beta" ? "BÊTA " : ""}Bug ${severity}] ${title}`,
      html: emailLayout(
        "Nouveau rapport de bug",
        `<p><b>De :</b> ${esc(profile.username)} (${esc(profile.email)})<br><b>Sévérité :</b> ${esc(severity)}<br><b>Version de l’app :</b> ${esc(appVersion || "—")}<br><b>Windows :</b> ${esc(windowsVersion || "—")}</p>
         <p><b>${esc(title)}</b></p>
         <blockquote style="margin:0;padding:12px 16px;background:#f9fafb;border-left:4px solid #dc2626;border-radius:6px;white-space:pre-wrap">${esc(description)}</blockquote>
         <p><a href="${esc(siteUrl())}/admin?tab=bugs" style="color:#7c3aed">Ouvrir la gestion des bugs</a></p>`,
      ),
    });
  }
  revalidatePath("/dashboard");
  return go(anchor, "ok", "Bug signalé, merci ! Tu peux suivre son statut ci-dessous.");
}

export async function updateBugAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = str(formData, "id", 50);
  const status = oneOf(BUG_STATUSES, str(formData, "status", 20));
  const note = str(formData, "admin_note", 2000);
  if (!isUuid(id) || !status) return go("/admin?tab=bugs", "error", "Requête invalide.");

  const res = await rest(`/bug_reports?id=eq.${id}`, { method: "PATCH", body: { status, admin_note: note || null } });
  if (!res.ok) return go("/admin?tab=bugs", "error", `Mise à jour impossible : ${res.error}`);
  revalidatePath("/admin");
  revalidatePath("/dashboard");
  return go("/admin?tab=bugs", "ok", "Bug mis à jour.");
}

// ---------------------------------------------------------------------------
// Changelogs
// ---------------------------------------------------------------------------
export async function createChangelogAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const version = str(formData, "version", 30);
  const title = str(formData, "title", 140);
  const releaseType = oneOf(RELEASE_TYPES, str(formData, "release_type", 10));
  const channel = oneOf(CHANNELS, str(formData, "channel", 10));
  const downloadUrl = str(formData, "download_url", 500);
  const content = str(formData, "content", 10000);
  const publishedRaw = str(formData, "published_at", 40);

  if (!version || !title || !releaseType || !channel) return go("/admin?tab=changelogs", "error", "Version, titre, type et canal sont obligatoires.");
  if (downloadUrl && !isHttpUrl(downloadUrl)) return go("/admin?tab=changelogs", "error", "L’URL de téléchargement doit commencer par http(s)://.");
  const publishedAt = parisLocalToISO(publishedRaw) ?? new Date().toISOString();

  const res = await rest(`/changelogs`, {
    method: "POST",
    body: {
      version,
      title,
      release_type: releaseType,
      channel,
      content: content || null,
      download_url: downloadUrl || null,
      is_published: true,
      published_at: publishedAt,
    },
  });
  if (!res.ok) return go("/admin?tab=changelogs", "error", `Publication impossible : ${res.error}`);
  revalidateTag("latest-changelog");
  revalidatePath("/", "layout");
  return go("/admin?tab=changelogs", "ok", `Version ${version} publiée (${channel}).`);
}

export async function deleteChangelogAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = str(formData, "id", 50);
  if (!isUuid(id)) return go("/admin?tab=changelogs", "error", "Requête invalide.");
  const res = await rest(`/changelogs?id=eq.${id}`, { method: "DELETE" });
  if (!res.ok) return go("/admin?tab=changelogs", "error", `Suppression impossible : ${res.error}`);
  revalidateTag("latest-changelog");
  revalidatePath("/", "layout");
  return go("/admin?tab=changelogs", "ok", "Version supprimée.");
}

// ---------------------------------------------------------------------------
// Actualités
// ---------------------------------------------------------------------------
export async function createNewsAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const title = str(formData, "title", 160);
  const slug = slugify(str(formData, "slug", 100) || title);
  const summary = str(formData, "summary", 400);
  const content = str(formData, "content", 20000);
  if (!title || !slug) return go("/admin?tab=news", "error", "Le titre est obligatoire.");

  const res = await rest(`/news`, {
    method: "POST",
    body: { title, slug, summary: summary || null, content: content || null, is_published: true },
  });
  if (!res.ok) return go("/admin?tab=news", "error", res.status === 409 ? "Ce slug existe déjà, choisis-en un autre." : `Publication impossible : ${res.error}`);
  revalidatePath("/news");
  revalidatePath("/admin");
  return go("/admin?tab=news", "ok", "Actualité publiée.");
}

export async function deleteNewsAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = str(formData, "id", 50);
  if (!isUuid(id)) return go("/admin?tab=news", "error", "Requête invalide.");
  const res = await rest(`/news?id=eq.${id}`, { method: "DELETE" });
  if (!res.ok) return go("/admin?tab=news", "error", `Suppression impossible : ${res.error}`);
  revalidatePath("/news");
  revalidatePath("/admin");
  return go("/admin?tab=news", "ok", "Actualité supprimée.");
}

// ---------------------------------------------------------------------------
// Boîte à idées
// ---------------------------------------------------------------------------
export async function createFeatureRequestAction(formData: FormData): Promise<void> {
  const profile = await requireProfile();
  const title = str(formData, "title", 120);
  const description = str(formData, "description", 2000);
  if (title.length < 4) return go("/roadmap", "error", "Donne un titre à ton idée (4 caractères minimum).");

  const res = await rest(`/feature_requests`, {
    method: "POST",
    body: { user_id: profile.id, title, description: description || null },
  });
  if (!res.ok) return go("/roadmap", "error", `Idée non enregistrée : ${res.error}`);
  revalidatePath("/roadmap");
  revalidatePath("/admin");
  return go("/roadmap", "ok", "Idée proposée, merci !");
}

export async function toggleFeatureVoteAction(formData: FormData): Promise<void> {
  const profile = await requireProfile();
  const featureId = str(formData, "feature_id", 50);
  if (!isUuid(featureId)) return go("/roadmap", "error", "Requête invalide.");

  const existing = await rest<{ feature_id: string }[]>(`/feature_votes?select=feature_id&user_id=eq.${profile.id}&feature_id=eq.${featureId}`);
  const res =
    existing.data && existing.data.length > 0
      ? await rest(`/feature_votes?user_id=eq.${profile.id}&feature_id=eq.${featureId}`, { method: "DELETE" })
      : await rest(`/feature_votes`, { method: "POST", body: { user_id: profile.id, feature_id: featureId } });
  if (!res.ok) return go("/roadmap", "error", `Vote impossible : ${res.error}`);
  revalidatePath("/roadmap");
  redirect("/roadmap");
}

export async function updateFeatureStatusAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = str(formData, "id", 50);
  const status = oneOf(FEATURE_STATUSES, str(formData, "status", 20));
  if (!isUuid(id) || !status) return go("/admin?tab=ideas", "error", "Requête invalide.");
  const res = await rest(`/feature_requests?id=eq.${id}`, { method: "PATCH", body: { status } });
  if (!res.ok) return go("/admin?tab=ideas", "error", `Mise à jour impossible : ${res.error}`);
  revalidatePath("/roadmap");
  revalidatePath("/admin");
  return go("/admin?tab=ideas", "ok", "Statut de l’idée mis à jour.");
}

// ---------------------------------------------------------------------------
// Mot de passe
// ---------------------------------------------------------------------------
export async function changePasswordAction(formData: FormData): Promise<void> {
  const profile = await requireProfile();
  const current = String(formData.get("current_password") ?? "");
  const next = String(formData.get("new_password") ?? "");
  const confirm = String(formData.get("confirm_password") ?? "");

  if (!profile.email) return go("/dashboard#securite", "error", "Compte sans e-mail : changement impossible.");
  if (!current) return go("/dashboard#securite", "error", "Renseigne ton mot de passe actuel.");
  if (next.length < 8) return go("/dashboard#securite", "error", "Le nouveau mot de passe doit faire au moins 8 caractères.");
  if (next !== confirm) return go("/dashboard#securite", "error", "La confirmation ne correspond pas au nouveau mot de passe.");
  if (next === current) return go("/dashboard#securite", "error", "Le nouveau mot de passe doit être différent de l’ancien.");

  // On vérifie l'ancien mot de passe en se reconnectant : cela donne aussi une session toute fraîche
  const check = await supabaseFetch<AuthSession>("/auth/v1/token?grant_type=password", {
    method: "POST",
    body: { email: profile.email, password: current },
    anon: true,
  });
  const fresh = check.data;
  if (!check.ok || !fresh?.access_token) return go("/dashboard#securite", "error", "Mot de passe actuel incorrect.");

  const res = await supabaseFetch("/auth/v1/user", { method: "PUT", body: { password: next }, token: fresh.access_token });
  if (!res.ok) return go("/dashboard#securite", "error", frAuthError(res.error));

  await setSessionCookies(fresh);
  return go("/dashboard#securite", "ok", "Mot de passe modifié.");
}

export async function requestPasswordResetAction(formData: FormData): Promise<void> {
  const email = str(formData, "email", 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return go("/forgot-password", "error", "Adresse e-mail invalide.");

  const res = await supabaseFetch("/auth/v1/recover", { method: "POST", body: { email }, anon: true });
  if (res.status === 429) return go("/forgot-password", "error", "Trop de demandes. Réessaie dans quelques minutes.");
  // Même réponse que le compte existe ou non (on ne révèle pas qui est inscrit)
  return go("/forgot-password", "ok", "Si un compte existe pour cette adresse, un e-mail de réinitialisation vient d’être envoyé. Pense à vérifier tes spams.");
}

export async function resetPasswordAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) return go("/forgot-password", "error", "Lien expiré ou déjà utilisé. Redemande un e-mail de réinitialisation.");
  const next = String(formData.get("new_password") ?? "");
  const confirm = String(formData.get("confirm_password") ?? "");
  if (next.length < 8) return go("/reset-password", "error", "Le mot de passe doit faire au moins 8 caractères.");
  if (next !== confirm) return go("/reset-password", "error", "La confirmation ne correspond pas.");

  const res = await supabaseFetch("/auth/v1/user", { method: "PUT", body: { password: next }, token: session.accessToken });
  if (!res.ok) return go("/reset-password", "error", frAuthError(res.error));
  return go("/dashboard", "ok", "Mot de passe modifié. Tu es connecté.");
}

// ---------------------------------------------------------------------------
// Ajouts : modification d'une version, suppression d'une idée, révocation du titre bêta
// ---------------------------------------------------------------------------
export async function updateChangelogAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = str(formData, "id", 50);
  const version = str(formData, "version", 30);
  const title = str(formData, "title", 140);
  const releaseType = oneOf(RELEASE_TYPES, str(formData, "release_type", 10));
  const channel = oneOf(CHANNELS, str(formData, "channel", 10));
  const downloadUrl = str(formData, "download_url", 500);
  const content = str(formData, "content", 10000);
  const publishedRaw = str(formData, "published_at", 40);
  const isPublished = formData.get("is_published") === "on";

  if (!isUuid(id) || !version || !title || !releaseType || !channel) return go("/admin?tab=changelogs", "error", "Version, titre, type et canal sont obligatoires.");
  if (downloadUrl && !isHttpUrl(downloadUrl)) return go("/admin?tab=changelogs", "error", "L’URL de téléchargement doit commencer par http(s)://.");

  const body: Record<string, unknown> = {
    version,
    title,
    release_type: releaseType,
    channel,
    content: content || null,
    download_url: downloadUrl || null,
    is_published: isPublished,
  };
  const publishedAt = parisLocalToISO(publishedRaw);
  if (publishedAt) body.published_at = publishedAt;

  const res = await rest(`/changelogs?id=eq.${id}`, { method: "PATCH", body });
  if (!res.ok) return go("/admin?tab=changelogs", "error", `Modification impossible : ${res.error}`);
  revalidateTag("latest-changelog");
  revalidatePath("/", "layout");
  return go("/admin?tab=changelogs", "ok", `Version ${version} modifiée.`);
}

export async function deleteFeatureRequestAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = str(formData, "id", 50);
  if (!isUuid(id)) return go("/admin?tab=ideas", "error", "Requête invalide.");
  const res = await rest(`/feature_requests?id=eq.${id}`, { method: "DELETE" });
  if (!res.ok) return go("/admin?tab=ideas", "error", `Suppression impossible : ${res.error}`);
  revalidatePath("/roadmap");
  revalidatePath("/admin");
  return go("/admin?tab=ideas", "ok", "Idée supprimée du fil.");
}

export async function revokeBetaAction(): Promise<void> {
  const profile = await requireProfile();
  if (profile.role !== "beta") return go("/dashboard#beta", "error", "Tu n’es pas bêta-testeur.");
  const res = await rest(`/profiles?id=eq.${profile.id}`, { method: "PATCH", body: { role: "user", beta_status: "none" } });
  if (!res.ok) return go("/dashboard#beta", "error", `Révocation impossible : ${res.error}`);
  revalidatePath("/", "layout");
  return go("/dashboard#beta", "ok", "Ton titre de bêta-testeur a été révoqué.");
}

export async function deleteBugAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = str(formData, "id", 50);
  if (!isUuid(id)) return go("/admin?tab=bugs", "error", "Requête invalide.");
  const res = await rest(`/bug_reports?id=eq.${id}`, { method: "DELETE" });
  if (!res.ok) return go("/admin?tab=bugs", "error", `Suppression impossible : ${res.error}`);
  revalidatePath("/admin");
  revalidatePath("/dashboard");
  return go("/admin?tab=bugs", "ok", "Bug supprimé définitivement.");
}
