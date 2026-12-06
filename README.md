# Installation

1. Supabase > SQL Editor : coller et exécuter `supabase/schema.sql`.
2. Copier le dossier `src/`, `vercel.json`, `tsconfig.json`, `package.json` dans le projet (voir notes ci-dessous).
   - Remplacer : `src/app/layout.js`, `src/components/Topbar.js`
   - Supprimer `jsconfig.json` (remplacé par `tsconfig.json`).
3. Variables d'environnement (`.env.local` et Vercel) : voir `.env.local.example`.
4. S'inscrire sur le site, puis dans le SQL Editor :
   `update public.profiles set role = 'admin' where email = 'ton@email.fr';`

## Mot de passe oublié (Supabase)
Authentication > Email Templates > « Reset Password » : lien
`{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery`
