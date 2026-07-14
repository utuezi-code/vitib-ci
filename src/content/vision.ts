import type { Localized } from "./types";

/**
 * Contenu de la page d'accueil (hero + vision).
 * ⚠️ Ce texte est susceptible d'être remplacé par une version validée par la
 * Direction Générale du VITIB. Modifier uniquement ce fichier, ne pas toucher
 * aux composants qui le consomment (Home.tsx, About.tsx).
 */

export const heroTitle: Localized<string> = {
  fr: "Bâtir le hub technologique de l'Afrique de l'Ouest.",
  en: "Building West Africa's technology hub.",
};

export const heroSubtitle: Localized<string> = {
  fr: "Village des Technologies de l'Information et de la Biotechnologie — 12 projets stratégiques à l'horizon 2035.",
  en: "Village of Information Technologies and Biotechnology — 12 strategic projects for the 2035 horizon.",
};

export const visionParagraphs: Localized<string[]> = {
  fr: [
    "Le VITIB, opérateur de la Zone Franche de la Biotechnologie, des Technologies de l'Information et de la Communication (ZBTIC) à Grand-Bassam, engage une nouvelle phase de développement structurée autour d'un portefeuille de projets stratégiques complémentaires. Ce portefeuille couvre l'ensemble de la chaîne de valeur de l'écosystème technologique visé : formation et compétences, infrastructures numériques souveraines, intelligence artificielle et innovation, biotechnologies et santé, industries et services digitaux, ville intelligente et technologies vertes, immobilier d'affaires et hôtellerie.",
    "À l'horizon 2035, l'ambition est de faire du VITIB le principal hub technologique, d'innovation et de biotechnologie d'Afrique de l'Ouest, catalyseur de l'investissement, moteur de création d'emplois qualifiés, de compétitivité et de souveraineté numérique au service de la Côte d'Ivoire.",
  ],
  en: [
    "VITIB, operator of the Biotechnology, Information and Communication Technologies Free Zone (ZBTIC) in Grand-Bassam, is launching a new development phase structured around a portfolio of complementary strategic projects. This portfolio spans the entire value chain of the targeted technology ecosystem: training and skills, sovereign digital infrastructure, artificial intelligence and innovation, biotechnology and health, digital industries and services, smart city and green technologies, business real estate and hospitality.",
    "By 2035, the ambition is to make VITIB the leading technology, innovation and biotechnology hub in West Africa — a catalyst for investment, a driver of qualified job creation, competitiveness, and digital sovereignty for Côte d'Ivoire.",
  ],
};

export const exploreCta: Localized<string> = {
  fr: "Explorer le portefeuille",
  en: "Explore the portfolio",
};
