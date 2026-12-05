import "./globals.css";

export const metadata = {
  title: "Mes Logiciels — Skript Draft",
  description: "Téléchargement gratuit de mes applications",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
