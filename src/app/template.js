// Re-monté à chaque navigation : rejoue l'animation d'ouverture « paperIn » de l'app
export default function Template({ children }) {
  return <div className="page-in">{children}</div>;
}
