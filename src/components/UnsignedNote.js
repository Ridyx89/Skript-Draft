const Shield = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l8 3v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-3z" /><path d="M12 8v4.5M12 15.5v.01" />
  </svg>
);

// variant="full" : encadré complet (pages de téléchargement) · "short" : une ligne, à côté des boutons de téléchargement
export function UnsignedNote({ variant = "short" }) {
  if (variant === "full") {
    return (
      <aside className="note" role="note">
        <Shield />
        <div>
          <strong>Application non signée numériquement</strong>
          <p>
            Skript Draft n’est pas signée numériquement : au lancement, Windows peut afficher le message « Windows a protégé votre ordinateur ».
            C’est normal. Clique alors sur <b>Informations complémentaires</b>, puis sur <b>Exécuter quand même</b>.
          </p>
        </div>
      </aside>
    );
  }
  return (
    <p className="note-s">
      <Shield />
      <span>Application non signée : si Windows affiche « Windows a protégé votre ordinateur », clique sur <b>Informations complémentaires</b> puis sur <b>Exécuter quand même</b>.</span>
    </p>
  );
}
