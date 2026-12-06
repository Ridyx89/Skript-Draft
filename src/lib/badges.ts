// Catalogue des badges / titres, attribués par un administrateur (colonne profiles.badge_title)
export const BADGES = [
  { label: "Fondateur", emoji: "👑" },
  { label: "Membre Fondateur", emoji: "🏛️" },
  { label: "Administrateur", emoji: "🛡️" },
  { label: "Modérateur", emoji: "🔨" },
  { label: "Bêta-Testeur Émérite", emoji: "🧪" },
  { label: "Chasseur de Bugs", emoji: "🐛" },
  { label: "Exterminateur de Bugs", emoji: "🪲" },
  { label: "Œil de Lynx", emoji: "👁️" },
  { label: "Idéateur", emoji: "💡" },
  { label: "Visionnaire", emoji: "🔭" },
  { label: "Contributeur", emoji: "🤝" },
  { label: "Traducteur", emoji: "🌍" },
  { label: "Designer", emoji: "🎨" },
  { label: "Testeur Windows", emoji: "🪟" },
  { label: "Mentor", emoji: "🎓" },
  { label: "Ambassadeur", emoji: "📣" },
  { label: "Supporter", emoji: "💜" },
  { label: "Pionnier", emoji: "🚀" },
  { label: "Perfectionniste", emoji: "✨" },
  { label: "Vétéran", emoji: "🏅" },
] as const;

export function isValidBadge(label: string): boolean {
  return BADGES.some((b) => b.label === label);
}

export function badgeLabel(title: string | null | undefined): string {
  if (!title) return "";
  const b = BADGES.find((x) => x.label === title);
  return b ? `${b.emoji} ${b.label}` : `🏅 ${title}`;
}
