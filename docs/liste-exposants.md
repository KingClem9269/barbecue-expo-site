# Liste des exposants : lue en direct dans Bunny Hunter

La page [/exposants](../app/[locale]/exposants/page.tsx) et le mur de logos de
`/presentation-exposants` affichent les marques exposantes de l'édition en
cours. Depuis décembre 2026, elles sont lues **en direct dans Bunny Hunter**
(expo.jpc-events.com), l'outil où chaque exposant remplit ses fiches marque.

## Ce que ça veut dire

- Un exposant modifie sa description, son logo, ses liens, ses catégories ou
  ses photos dans son espace exposant : le site l'affiche **en une minute
  environ**, sans import, sans commit, sans redéploiement.
- Une vente signée dans Bunny Hunter fait apparaître l'exposant ; ses marques
  sont celles de sa fiche société.
- Les logos et les photos restent dans le stockage de Bunny Hunter : plus de
  copie dans `public/exposants-2027/`, plus de passage par le Drive.

## Comment ça marche

1. `lib/brands.ts` appelle la lecture publique de Bunny Hunter
   (`public_project_exhibitors`, la même que sa page publique des exposants)
   pour le salon `SALON.bunnyHunterProjet` (`lib/salon.ts`).
2. `lib/exposants-bunny-hunter.ts` convertit la réponse au format `Brand` de la
   liste : une fiche par marque, nom de l'exposant quand il diffère, liens
   complétés (`@compte` → adresse), catégories retrouvées par leur libellé
   français (les deux outils ont la même taxonomie).
3. Next garde la réponse 60 secondes (`DELAI_EXPOSANTS`) : au plus une lecture
   de Bunny Hunter par minute, quel que soit le trafic.

## Réglage

| Variable (Vercel et `.env.local`) | Rôle |
| --- | --- |
| `BH_SUPABASE_ANON_KEY` | Clé publique de Bunny Hunter (celle de son application web). **Sans elle, le site garde la liste figée.** |
| `BH_SUPABASE_URL` | Facultatif : adresse du projet Bunny Hunter. |

Dans `lib/salon.ts` :

- `bunnyHunterProjet` : le salon lu (à changer à chaque édition) ;
- `standsPublies` : `false` tant que le plan bouge, `true` pour afficher le
  numéro de stand sur chaque fiche.

## Si Bunny Hunter ne répond pas

- Le site continue de servir la dernière liste lue (cache de Next) et réessaie
  à chaque visite passé le délai.
- S'il n'a encore rien lu (premier affichage après un déploiement pendant une
  panne), il affiche la **liste de secours** : `content/brands/exposants-2027.json`,
  le dernier import du Drive. Jamais de page en erreur.

## Ce qui reste du système d'avant

- `content/brands/exposants-2027.json` et `public/exposants-2027/` : liste de
  secours seulement. `npm run exposants` (import du Drive) n'est plus nécessaire
  pour publier ; il ne sert qu'à rafraîchir ce secours.
- `content/brands/categories-2027.json` : catégories posées à la main, utilisées
  **seulement** pour une marque dont l'exposant n'a coché aucune catégorie.

## Tests

`npm run test:exposants` : conversion des fiches (liens, catégories, images,
doublons, tri), sans appel réseau.
