export function fmtDate(iso: string | null | undefined): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" });
}

export function fmtDateTime(iso: string | null | undefined): string {
  if (!iso) return "";
  return new Date(iso).toLocaleString("fr-FR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });
}

export function first(v: string | string[] | undefined): string {
  return Array.isArray(v) ? (v[0] ?? "") : (v ?? "");
}

export const ROLE_LABEL = { user: "Membre", beta: "Bêta-Testeur", admin: "Admin" } as const;
export const SEVERITY_LABEL = { low: "Faible", normal: "Normale", critical: "Critique" } as const;
export const BUG_STATUS_LABEL = { open: "Ouvert", in_progress: "En cours", resolved: "Résolu", closed: "Fermé" } as const;
export const FEATURE_STATUS_LABEL = {
  under_review: "À l’étude",
  planned: "Planifié",
  in_progress: "En cours",
  completed: "Terminé",
  declined: "Refusé",
} as const;
export const RELEASE_TYPE_LABEL = { major: "Majeure", minor: "Mineure", patch: "Correctif", hotfix: "Hotfix", beta: "Bêta" } as const;
