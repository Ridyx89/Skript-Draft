import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Skript Draft — L'espace d'écriture & d'apprentissage interactif",
  description:
    "Découvrez Skript Draft : un cahier Seyès interactif, des fiches de révision, des flashcards et une synthèse vocale intégrée pour apprendre efficacement.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Navbar />
        <main className="main-content">{children}</main>
      </body>
    </html>
  );
}
