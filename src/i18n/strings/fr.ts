const fr = {
  "nav.home": "Accueil",
  "nav.explorer": "Explorer",
  "nav.portfolio": "Portefeuille",
  "nav.about": "À propos",
  "nav.contact": "Contact",

  "home.stats.title": "VITIB en chiffres",
  "home.axes.title": "7 axes stratégiques, 12 projets",
  "home.axes.subtitle": "Un portefeuille structuré couvrant toute la chaîne de valeur technologique.",
  "home.cta.list": "Voir la liste des projets",
  "home.cta.explore3d": "Explorer en 3D",

  "explorer.title": "Explorer le portefeuille",
  "explorer.instructions.desktop": "Cliquez-glissez pour pivoter, molette pour zoomer. Cliquez un point pour explorer un axe.",
  "explorer.instructions.mobile": "Glissez pour pivoter, pincez pour zoomer. Touchez un point pour explorer un axe.",
  "explorer.back": "Vue d'ensemble",
  "explorer.loading": "Chargement de la scène 3D…",
  "explorer.listMode": "Mode liste",
  "explorer.fallback.notice": "Version carte 2D (WebGL indisponible ou appareil mobile).",

  "axis.badge": "Axe",
  "axis.projects": "Projets de cet axe",
  "axis.viewProject": "Voir la fiche projet",
  "axis.backToMap": "Retour à la carte",

  "project.back": "Retour",
  "project.axis": "Axe stratégique",
  "project.promoteur": "Promoteur",
  "project.emplacement": "Emplacement",
  "project.investissement": "Investissement",
  "project.partenaires": "Partenaires",
  "project.cibles": "Cibles",
  "project.contexte": "Contexte",
  "project.objectifs": "Objectifs",
  "project.composantes": "Composantes",
  "project.impact": "Impact stratégique",
  "project.cta.contact": "Contacter le VITIB pour ce projet",
  "project.notFound": "Projet introuvable.",

  "portfolio.title": "Portefeuille de projets stratégiques",
  "portfolio.subtitle": "Vue liste et tableau — accessible, imprimable, sans navigation 3D.",
  "portfolio.table.project": "Projet",
  "portfolio.table.axis": "Axe",
  "portfolio.table.investment": "Investissement",
  "portfolio.table.total": "Total portefeuille (projets chiffrés)",
  "portfolio.disclaimer": "Écarts entre certaines fiches projet et ce tableau de synthèse : données du catalogue source VITIB, en cours de validation par la Direction Générale.",

  "about.title": "Le VITIB en bref",
  "about.stats.title": "Chiffres clés",

  "contact.title": "Contact investisseurs",
  "contact.subtitle": "Une question sur un projet, un partenariat à discuter ? Contactez l'équipe VITIB.",
  "contact.phone": "Téléphone",
  "contact.email": "Email",
  "contact.address": "Adresse",
  "contact.form.name": "Nom complet",
  "contact.form.organisation": "Organisation",
  "contact.form.email": "Email",
  "contact.form.project": "Projet concerné (optionnel)",
  "contact.form.message": "Message",
  "contact.form.submit": "Envoyer la demande",
  "contact.form.success": "Merci, votre message a été préparé. Votre client email va s'ouvrir pour l'envoyer à info@vitib.ci.",

  "footer.rights": "Tous droits réservés.",
  "footer.tagline": "Le hub technologique de l'Afrique de l'Ouest.",

  "common.undetermined": "À déterminer",
  "common.readMore": "En savoir plus",
} as const;

export default fr;
export type TranslationKey = keyof typeof fr;
