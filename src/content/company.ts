import type { Localized } from "./types";

/** Coordonnées et informations institutionnelles, reprises du catalogue VITIB. */
export const contact = {
  phone: "+225 21 31 29 00",
  email: "info@vitib.ci",
  address: {
    fr: "VITIB S.A, Zone Franche de la Biotechnologie et des TIC, Grand-Bassam, Côte d'Ivoire",
    en: "VITIB S.A, Biotechnology and ICT Free Zone, Grand-Bassam, Côte d'Ivoire",
  } satisfies Localized<string>,
};

export const aboutText: Localized<string[]> = {
  fr: [
    "Le VITIB (Village des Technologies de l'Information et de la Biotechnologie) est l'opérateur de la Zone Franche de la Biotechnologie, des Technologies de l'Information et de la Communication (ZBTIC) à Grand-Bassam, Côte d'Ivoire.",
    "Le site héberge aujourd'hui plus de 100 entreprises agréées, dont 8 entreprises de biotechnologie, ainsi que 8 data centers, pour plus de 1 800 emplois directs déjà créés.",
    "Avec le portefeuille de projets stratégiques 2035, le VITIB engage une nouvelle phase de développement pour devenir le principal hub technologique, d'innovation et de biotechnologie d'Afrique de l'Ouest.",
  ],
  en: [
    "VITIB (Village of Information Technologies and Biotechnology) operates the Biotechnology, Information and Communication Technologies Free Zone (ZBTIC) in Grand-Bassam, Côte d'Ivoire.",
    "The site currently hosts more than 100 licensed companies, including 8 biotechnology companies, as well as 8 data centers, for more than 1,800 direct jobs already created.",
    "With the 2035 strategic project portfolio, VITIB is launching a new development phase to become the leading technology, innovation and biotechnology hub in West Africa.",
  ],
};
