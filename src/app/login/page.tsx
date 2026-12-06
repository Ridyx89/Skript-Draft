import Link from "next/link";
import { redirect } from "next/navigation";
import Flash from "@/components/Flash";
import { loginAction, signupAction } from "@/app/actions";
import { getCurrentProfile } from "@/lib/supabase";
import { first } from "@/lib/format";

export const metadata = { title: "Connexion" };
export const dynamic = "force-dynamic";

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function LoginPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  if (await getCurrentProfile()) redirect("/dashboard");
  const next = first(sp.next);

  return (
    <div className="ac-wrap page-in">
      <section className="panel ac-head">
        <div className="grow">
          <h1>Mon compte Skript Draft</h1>
          <p className="muted">Connecte-toi pour signaler un bug, voter pour des idées ou postuler au programme Bêta-Testeur.</p>
        </div>
      </section>

      <Flash ok={first(sp.ok)} error={first(sp.error)} />

      <div className="ac-grid2">
        <section className="ac-card" id="connexion">
          <h2>Connexion</h2>
          <form action={loginAction} className="ac-form">
            <input type="hidden" name="next" value={next} />
            <label className="ac-field">
              <span>Adresse e-mail</span>
              <input className="ac-input" type="email" name="email" autoComplete="email" required />
            </label>
            <label className="ac-field">
              <span>Mot de passe</span>
              <input className="ac-input" type="password" name="password" autoComplete="current-password" required />
            </label>
            <button type="submit" className="btn btn-primary">Se connecter</button>
            <Link href="/forgot-password" className="muted small">Mot de passe oublié ?</Link>
          </form>
        </section>

        <section className="ac-card" id="inscription">
          <h2>Créer un compte</h2>
          <form action={signupAction} className="ac-form">
            <label className="ac-field">
              <span>Pseudo (3 à 24 caractères)</span>
              <input className="ac-input" type="text" name="username" minLength={3} maxLength={24} autoComplete="nickname" required />
            </label>
            <label className="ac-field">
              <span>Adresse e-mail</span>
              <input className="ac-input" type="email" name="email" autoComplete="email" required />
            </label>
            <label className="ac-field">
              <span>Mot de passe (8 caractères minimum)</span>
              <input className="ac-input" type="password" name="password" minLength={8} autoComplete="new-password" required />
            </label>
            <button type="submit" className="btn btn-primary">Créer mon compte</button>
          </form>
        </section>
      </div>
    </div>
  );
}
