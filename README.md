# Troc Travail — Back-office

Espace d'administration de la plateforme Troc Travail : pilotage des indicateurs,
modération des annonces et des profils, référentiel de catégories partagé avec
l'application mobile, gestion des litiges et tarification des abonnements.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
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

## Développement

```bash
npm install
npm run dev      # http://localhost:3001
```

Les données proviennent de `lib/data.ts` (fixtures + latence simulée pour exercer les
états de chargement). Chaque `fetch*` est prêt à être remplacé par un appel API réel.

## Build

```bash
npm run build
npm start
```

`NEXT_DIST_DIR` permet de compiler dans un dossier séparé (`NEXT_DIST_DIR=.next-build npm run build`)
sans écraser le `.next` d'un serveur de développement en cours d'exécution.

## Déploiement

Déployé sur Vercel — framework détecté automatiquement (Next.js), aucune variable
d'environnement requise à ce stade.
