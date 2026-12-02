# Branchement sur votre propre base (randrianarsion)

## Variables d'environnement à renseigner
| Variable | Rôle |
|---|---|
| `DB_HOST` | hôte PostgreSQL / pooler Supabase |
| `DB_PORT` | `6543` (défaut) ou `5432` |
| `DB_NAME` | `randrianarsion` (défaut) — à changer ici si l'orthographe diffère |
| `DB_USER` | utilisateur de la base |
| `DB_PASSWORD` | mot de passe |

Les anciennes variables `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` ne servent plus : supprimez-les.

## Ce qui a changé
- Plus de client Supabase (`@supabase/*` retiré) : accès direct PostgreSQL via `pg` (`lib/db.ts`).
- Plus de schéma `auth` : comptes, mots de passe (scrypt) et sessions sont dans `public`
  (`users`, `user_sessions`, `login_attempts`). Cookie de session `rs_session` (HttpOnly).
- Plus de confirmation d'e-mail : le compte est actif immédiatement après l'inscription.
- `place_order` reçoit l'id utilisateur en paramètre (plus de `auth.uid()`).
- RLS activée sans politique + droits retirés à `anon`/`authenticated` : vos tables ne sont pas exposées par l'API REST Supabase.

## Migrations
`pnpm build` (et `pnpm db:migrate`) exécute `db/migrations/*.sql` sur votre base, une seule fois chacune.
