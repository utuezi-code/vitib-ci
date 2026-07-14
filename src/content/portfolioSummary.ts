import type { Localized } from "./types";

/**
 * Tableau récapitulatif du portefeuille — reproduit tel quel depuis la
 * section 9 du brief VITIB ("donnée de synthèse pour la page dédiée").
 *
 * ⚠️ Ce tableau, tel que fourni par VITIB, ne se reconcilie pas totalement
 * avec les montants indiqués sur certaines fiches projet (voir le
 * commentaire en tête de `projects.ts`), et son total "≈127,8 Mds FCFA" ne
 * correspond pas à la somme arithmétique des lignes ci-dessous. Il est
 * affiché tel quel (aucune donnée inventée ni recalculée) et doit être
 * validé par la Direction Générale du VITIB avant mise en production.
 */
export interface PortfolioSummaryRow {
  id: string;
  axeId: number;
  titre: Localized<string>;
  montantLabel: Localized<string>;
}

export const portfolioSummaryRows: PortfolioSummaryRow[] = [
  { id: "01", axeId: 1, titre: { fr: "Stratégie de développement du VITIB 2035", en: "VITIB 2035 Development Strategy" }, montantLabel: { fr: "51,3 Mds FCFA", en: "FCFA 51.3bn" } },
  { id: "02", axeId: 1, titre: { fr: "Cadre institutionnel, réglementaire & financier", en: "Institutional, Regulatory & Financial Framework" }, montantLabel: { fr: "—", en: "—" } },
  { id: "03", axeId: 2, titre: { fr: "Renforcement des compétences", en: "Skills Development" }, montantLabel: { fr: "450 000 000 FCFA", en: "FCFA 450,000,000" } },
  { id: "04", axeId: 2, titre: { fr: "École 42", en: "42 School" }, montantLabel: { fr: "3 837 067 812 FCFA", en: "FCFA 3,837,067,812" } },
  { id: "05", axeId: 3, titre: { fr: "Hub d'infrastructures numériques", en: "Digital Infrastructure Hub" }, montantLabel: { fr: "33 Mds FCFA", en: "FCFA 33bn" } },
  { id: "06", axeId: 4, titre: { fr: "IA & Innovation", en: "AI & Innovation" }, montantLabel: { fr: "14 Mds FCFA", en: "FCFA 14bn" } },
  { id: "07", axeId: 4, titre: { fr: "Industries & Services digitaux", en: "Digital Industries & Services" }, montantLabel: { fr: "15 Mds FCFA", en: "FCFA 15bn" } },
  { id: "08", axeId: 4, titre: { fr: "Cité de l'Innovation & de la Culture", en: "Innovation & Culture City" }, montantLabel: { fr: "100 Mds FCFA", en: "FCFA 100bn" } },
  { id: "09", axeId: 5, titre: { fr: "Biotech & Santé", en: "Biotech & Health" }, montantLabel: { fr: "49 Mds FCFA", en: "FCFA 49bn" } },
  { id: "10", axeId: 6, titre: { fr: "Smart City & R&D", en: "Smart City & R&D" }, montantLabel: { fr: "9 Mds FCFA", en: "FCFA 9bn" } },
  { id: "11", axeId: 7, titre: { fr: "Parc immobilier de bureaux", en: "Office Real-Estate Park" }, montantLabel: { fr: "—", en: "—" } },
  { id: "12", axeId: 7, titre: { fr: "Complexe hôtelier", en: "Hotel Complex" }, montantLabel: { fr: "3,5 Mds FCFA", en: "FCFA 3.5bn" } },
];

export const portfolioTotalLabel: Localized<string> = {
  fr: "≈ 127,8 Mds FCFA",
  en: "≈ FCFA 127.8bn",
};
