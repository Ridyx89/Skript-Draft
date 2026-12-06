import Link from "next/link";
import { redirect } from "next/navigation";
import Flash from "@/components/Flash";
import { requestPasswordResetAction } from "@/app/actions";
import { getCurrentProfile } from "@/lib/supabase";
import { first } from "@/lib/format";

export const metadata = { title: "Mot de passe oublié" };
export const dynamic = "force-dynamic";

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function ForgotPasswordPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  if (await getCurrentProfile()) redirect("/dashboard#securite");

  return (
    <div className="ac-wrap page-in">
      <section className="panel ac-head">
        <div className="grow">
          <h1>Mot de passe oublié</h1>
          <p className="muted">Indique l’adresse e-mail de ton compte : tu recevras un lien pour choisir un nouveau mot de passe.</p>
        </div>
      </section>

      <Flash ok={first(sp.ok)} error={first(sp.error)} />

      <section className="ac-card">
        <form action={requestPasswordResetAction} className="ac-form">
          <label className="ac-field">
            <span>Adresse e-mail</span>
            <input className="ac-input" type="email" name="email" autoComplete="email" required />
          </label>
          <div className="ac-actions">
            <button type="submit" className="btn btn-primary">Envoyer le lien</button>
            <Link href="/login" className="btn">Retour à la connexion</Link>
          </div>
        </form>
      </section>
    </div>
  );
}
