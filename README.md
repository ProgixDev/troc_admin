# Troc Travail — Back-office

Espace d'administration de la plateforme Troc Travail : pilotage des indicateurs,
modération des annonces et des profils, référentiel de catégories partagé avec
l'application mobile, gestion des litiges et tarification des abonnements.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Supabase** — Postgres, Auth (e-mail / mot de passe) et RLS. Même projet que
  l'app mobile ; le back-office lit via des RPC `admin_*` protégées et écrit
  directement dans les tables sous RLS.
- **Tailwind CSS** — tokens repris de `AppColors` de l'app Flutter (navy `#173B72`,
  bleu `#2C5AA0`, orange `#FF6B35`)
- **Framer Motion** — pills de navigation, modales, slide-overs, toasts, drag & drop
- **Recharts** — courbes de conversion et volumes de trocs
- **Radix UI** — primitives accessibles (dialog, select, dropdown, switch), restylées

## Sections

| Route | Contenu |
| --- | --- |
| `/` | KPI (utilisateurs, annonces, conversion Premium, trocs), graphiques, activité récente |
| `/users` | Comptes, abonnements, suspension et suppression de profils |
| `/listings` | Annonces publiées, signalements, suspension |
| `/moderation` | Validation des annonces reçues de l'app mobile : accepter ou refuser avec motif |
| `/categories` | Référentiel services / objets, réordonnable, partagé avec l'app |
| `/disputes` | Litiges et historique complet des conversations |
| `/subscriptions` | Tarifs mensuel / annuel modifiables sans mise en production |
| `/settings` | Profil admin, notifications, règles de modération |

## Architecture

Découpage **par feature**, avec séparation Présentation / Application / Domaine /
Infrastructure là où la complexité le justifie.

```
config/            Clés de stockage, tailles de page, navigation
domain/            Types métier + unions partagées, sans dépendance framework
lib/
  supabase/        client (navigateur), server (RSC), middleware, database.types.ts (généré)
  utils/ motion.ts hooks/
components/
  ui/              Design system (Radix restylé, boutons, pills, toasts…)
  layout/          App shell (sidebar, topbar, command palette, transitions)
  data-table/      Table générique + filtres + pagination
features/<nom>/
  api.ts           Accès données : RPC `admin_*` en lecture, écritures directes sous RLS
  model.ts         Logique pure : types de filtre, prédicats, dérivations, constantes d'options
  use-<nom>.ts     Hook d'orchestration (état optimiste + rollback + toasts)
  components/*      Composants propres à la feature (panneaux, colonnes de table…)
  <nom>-view.tsx   Corps de page
features/auth/      Écran de connexion + garde d'accès (table `admins`)
middleware.ts       Rafraîchit la session et redirige vers /login si non-admin
app/(dashboard)/<route>/page.tsx   Shell serveur : `return <FeatureView />`
app/login/page.tsx
```

Règles de dépendances : `app → features → { components, lib, domain }` ;
`features/api → lib/supabase → domain` ; `domain` et `lib` ne dépendent de rien
d'interne. Une feature n'importe pas l'intérieur d'une autre — seule
`features/search` agrège les autres (index du command palette).

## Développement

```bash
npm install
cp .env.local.example .env.local   # renseigner URL + clé publiable Supabase
npm run dev                        # http://localhost:3001
```

Toutes les données viennent du projet Supabase. Chaque écran de liste charge un
tableau complet via une RPC `admin_*` (`admin_dashboard`, `admin_users`,
`admin_listings`, `admin_submissions`, `admin_categories`, `admin_pricing`,
`admin_disputes`) qui refuse tout appelant absent de la table `admins` ; le
filtrage et la pagination restent côté client. Les mutations écrivent
directement dans les tables, la RLS `is_admin()` faisant foi.

### Accès administrateur

Le back-office n'a pas d'inscription. Créer l'utilisateur dans **Supabase →
Authentication → Users**, puis l'ajouter à la table `admins` :

```sql
insert into public.admins (user_id, role, name)
select id, 'super-admin', '<Nom>' from auth.users where email = '<email>';
```

Régénérer les types après un changement de schéma :
`supabase gen types typescript --project-id <ref> > lib/supabase/database.types.ts`.

## Build

```bash
npm run build
npm start
```

`NEXT_DIST_DIR` permet de compiler dans un dossier séparé (`NEXT_DIST_DIR=.next-build npm run build`)
sans écraser le `.next` d'un serveur de développement en cours d'exécution.

## Déploiement

Déployé sur Vercel — framework détecté automatiquement (Next.js). Définir les
deux variables d'environnement (Production + Preview) :

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (clé publiable `sb_publishable_…`)
