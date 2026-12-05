import { Inter } from "next/font/google";
import "@/styles/app-ui.css";
import "@/styles/site.css";
import Topbar from "@/components/Topbar";
import { getAllLogiciels } from "@/data/logiciels";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata = {
  title: { default: "Skript Draft — Hub & releases", template: "%s | Skript Draft" },
  description: "Skript Draft : le studio d'écriture manuscrite et d'annotation pour Windows, macOS et Linux. Téléchargements, notes de version et archives.",
};

// Applique le thème enregistré (ou celui du système) avant l'affichage, pour éviter tout flash
const themeInit = `try{var m=localStorage.getItem('skript-mode');if(!m&&matchMedia('(prefers-color-scheme: dark)').matches)m='dark';if(m)document.documentElement.dataset.mode=m}catch(e){}`;

export default function RootLayout({ children }) {
  const app = getAllLogiciels()[0];
  return (
    // data-anim="on" + data-anim-level (subtle | normal | lively) = le réglage d'animations de l'app
    <html lang="fr" className={inter.variable} data-bg="mesh" data-anim="on" data-anim-level="lively" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
      <body>
        <div className="site">
          <Topbar />
          <main>{children}</main>
          <footer className="panel foot">
            <span>Skript Draft, logiciel libre sous licence MIT</span>
            <nav>
              <a href={app.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={app.releasesUrl} target="_blank" rel="noopener noreferrer">Releases</a>
              <a href={app.issuesUrl} target="_blank" rel="noopener noreferrer">Signaler un bug</a>
            </nav>
          </footer>
        </div>
      </body>
    </html>
  );
}
