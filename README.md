# VITIB 2035 — Site web immersif 3D

Site vitrine investisseurs du VITIB (Village des Technologies de l'Information
et de la Biotechnologie, Grand-Bassam, Côte d'Ivoire) : navigation 3D dans une
maquette stylisée du technopôle, 7 axes stratégiques, 12 fiches projets, mode
liste/portefeuille accessible, bilingue FR/EN.

## Stack

- React 19 + Vite + TypeScript
- React Three Fiber / drei (scène 3D)
- Tailwind CSS v4
- Framer Motion (transitions UI)
- React Router (routage)

## Lancer le projet en local

```bash
npm install
npm run dev       # http://localhost:5173
```

Autres commandes utiles :

```bash
npm run build     # build de production dans dist/
npm run preview   # sert le build de production en local
npm run lint      # oxlint
```

Le projet est un build statique : il se déploie tel quel sur Vercel, Netlify
ou tout hébergeur de fichiers statiques (commande de build `npm run build`,
dossier de sortie `dist`).

## Modifier le contenu sans toucher au code

Toutes les données affichées sur le site (projets, axes, chiffres clés,
texte de vision, coordonnées) vivent dans `src/content/`, sous forme de
fichiers TypeScript typés. **Aucune de ces données n'est écrite en dur dans
les composants** : pour changer un texte, un montant ou une position, il
suffit d'éditer le fichier concerné dans `src/content/`, sans recompiler de
logique.

| Fichier | Contenu |
|---|---|
| `src/content/vision.ts` | Titre du hero, accroche, paragraphes de vision de la page d'accueil. **C'est ce fichier qu'il faut remplacer quand la Direction Générale validera le texte définitif.** |
| `src/content/keyFigures.ts` | Bandeau de chiffres clés (accueil + `/a-propos`) |
| `src/content/axes.ts` | Les 7 axes stratégiques : titres, descriptions, couleur, position sur la carte 3D/2D, liste des projets rattachés |
| `src/content/projects.ts` | Les 12 fiches projets complètes (contexte, objectifs, composantes, impact, investissement, partenaires, cibles…) |
| `src/content/portfolioSummary.ts` | Tableau récapitulatif du portefeuille affiché sur `/portefeuille` |
| `src/content/company.ts` | Coordonnées (téléphone, email, adresse) et texte de la page `/a-propos` |
| `src/i18n/strings/fr.ts` / `en.ts` | Libellés d'interface (boutons, titres de sections, navigation) |

Chaque contenu éditorial (`vision`, `keyFigures`, `projects`, `axes`,
`company`) est structuré en **bilingue FR/EN** via le type `Localized<T> =
{ fr: T; en: T }` défini dans `src/content/types.ts`. Pour ajouter/modifier un
texte, il faut renseigner les deux langues.

### ⚠️ Écarts de données à valider avec le VITIB avant mise en production

Le document source (catalogue VITIB) contient plusieurs incohérences entre
les fiches projet détaillées et le tableau récapitulatif du portefeuille :

- **Projet 01** : fiche détaillée 58,3 Mds FCFA vs récapitulatif 51,3 Mds FCFA
- **Projet 02** : fiche détaillée 3,5 Mds FCFA vs récapitulatif « — » (non chiffré)
- **Projet 03** : fiche détaillée 550 000 000 FCFA vs récapitulatif 450 000 000 FCFA
- **Projet 04** : fiche détaillée 4,3 Mds FCFA (CAPEX+OPEX) vs récapitulatif 3 837 067 812 FCFA
- Le total « ≈127,8 Mds FCFA » du récapitulatif ne se reconstitue pas
  arithmétiquement à partir des lignes du même tableau.

Aucune de ces valeurs n'a été corrigée ni recalculée : le site affiche les
montants de la fiche projet (section « source de vérité » du brief) sur les
pages `/projet/:slug`, et reproduit le tableau récapitulatif tel quel sur
`/portefeuille`, avec un avertissement visible. Les commentaires en tête de
`src/content/projects.ts` et `src/content/portfolioSummary.ts` détaillent
chaque écart. À faire valider par la Direction Générale du VITIB avant
publication.

Le projet 11 (parc immobilier de bureaux) n'a pas de montant communiqué dans
le brief : il est affiché « À déterminer » / « To be determined », comme
demandé, plutôt que d'inventer un chiffre.

## Structure du projet

```
src/
  content/        # données éditoriales (voir tableau ci-dessus)
  i18n/           # contexte FR/EN + dictionnaires de libellés d'interface
  hooks/          # useWebGL, useIsMobile (détection pour le fallback 2D)
  components/
    layout/       # Navbar, Footer, LanguageSwitch
    ui/           # Button, StatBadge, ProjectCard, AxisPanel, SEO...
    scene/        # Scene3D, MapModel, Hotspot, CameraRig, HeroScene (3D)
    fallback/     # Map2D (carte 2D CSS pour mobile / WebGL indisponible)
  pages/          # une page par route (voir ci-dessous)
  App.tsx         # routage
```

## Routes

| Route | Page |
|---|---|
| `/` | Accueil : hero 3D, vision, chiffres clés, aperçu des 7 axes |
| `/explorer` | Expérience 3D immersive (carte + 7 hotspots d'axes) |
| `/axe/:slug` | Détail d'un axe stratégique et de ses projets |
| `/projet/:slug` | Fiche projet complète |
| `/portefeuille` | Vue liste/tableau de tous les projets (non-3D, imprimable) |
| `/a-propos` | VITIB en bref (chiffres clés existants) |
| `/contact` | Formulaire de contact investisseur (ouvre un mailto vers info@vitib.ci) |

## Expérience 3D et accessibilité

- La scène 3D (`/explorer`) est un modèle **stylisé low-poly** généré par
  code (aucun fichier 3D externe à charger) : plots de bâtiments colorés par
  axe, avenue principale, océan, palmiers. Les 7 axes sont des hotspots
  cliquables ; un clic anime la caméra vers la zone et ouvre un panneau
  listant les projets de l'axe.
- Le bundle Three.js/React Three Fiber est **chargé en différé** (`React.lazy`)
  uniquement sur les pages qui en ont besoin (`/` pour le hero, `/explorer`),
  afin de ne pas alourdir le chargement des autres pages sur connexion
  mobile lente.
- **Fallback automatique** : sur mobile (écran étroit ou pointeur tactile) ou
  si WebGL n'est pas disponible (`useWebGL`/`useIsMobile`), la scène 3D est
  remplacée par une carte 2D (CSS) avec les mêmes hotspots cliquables et la
  même logique de sélection d'axe.
- **Accessibilité clavier** : en plus du mode liste `/portefeuille` (texte
  intégral, imprimable), la page `/explorer` affiche une liste de boutons
  focusables au clavier reproduisant les 7 hotspots, pour naviguer sans
  dépendre du canvas 3D.

## i18n

Le sélecteur FR/EN (`LanguageSwitch`, en haut à droite) change la langue de
toute l'interface et du contenu éditorial. La langue choisie est mémorisée
(`localStorage`) et détectée par défaut depuis la langue du navigateur.
