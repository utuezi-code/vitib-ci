import type { KeyFigure } from "./types";

/** Chiffres clés existants du VITIB, affichés en bandeau sur l'accueil et /a-propos. */
export const keyFigures: KeyFigure[] = [
  {
    id: "investissement-existant",
    value: "40 Mds FCFA",
    label: { fr: "Investissement État + partenaires (existant)", en: "State + partners investment (existing)" },
  },
  {
    id: "entreprises-agreees",
    value: "+100",
    label: { fr: "Entreprises agréées", en: "Licensed companies" },
  },
  {
    id: "emplois-directs",
    value: "+1 800",
    label: { fr: "Emplois directs (existants)", en: "Direct jobs (existing)" },
  },
  {
    id: "entreprises-biotech",
    value: "8",
    label: { fr: "Entreprises de biotechnologie", en: "Biotechnology companies" },
  },
  {
    id: "data-centers",
    value: "8",
    label: { fr: "Data centers", en: "Data centers" },
  },
  {
    id: "chiffre-affaires",
    value: "36,59 Mds FCFA",
    label: { fr: "Chiffre d'affaires global estimé 2025", en: "Estimated total revenue 2025" },
  },
  {
    id: "total-portefeuille",
    value: "≈ 127,8 Mds FCFA",
    label: { fr: "Total portefeuille de projets chiffrés (2035)", en: "Total costed project portfolio (2035)" },
    highlight: true,
  },
  {
    id: "nb-projets",
    value: "12",
    label: { fr: "Projets stratégiques", en: "Strategic projects" },
    highlight: true,
  },
  {
    id: "nb-axes",
    value: "7",
    label: { fr: "Axes stratégiques", en: "Strategic pillars" },
  },
];
