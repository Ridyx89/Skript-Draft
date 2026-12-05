import Link from "next/link";

export default function NotFound() {
  return (
    <section className="panel hero">
      <h1><span className="grad-text">404</span></h1>
      <p className="lead">Cette page n’existe pas.</p>
      <Link href="/" className="top-btn lg primary">Retour à l’accueil</Link>
    </section>
  );
}
