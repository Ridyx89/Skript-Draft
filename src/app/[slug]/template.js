// Re-monté quand on change d'onglet (présentation, téléchargement…) : le contenu s'anime, l'en-tête et la pastille restent en place
export default function Template({ children }) {
  return <div className="page-in">{children}</div>;
}
