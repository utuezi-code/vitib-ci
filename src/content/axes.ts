import type { Axis } from "./types";

/**
 * Les 7 axes stratégiques du portefeuille VITIB 2035.
 * `position` fixe à la fois le placement du hotspot dans la scène 3D (x, z)
 * et sa position sur la carte 2D de secours (top/left en pourcentage).
 */
export const axes: Axis[] = [
  {
    id: 1,
    slug: "strategie-gouvernance",
    color: "#0D2D6B",
    position: { x: 12, z: 28, top: 78, left: 62 },
    projectIds: ["01", "02"],
    content: {
      fr: {
        titre: "Stratégie, gouvernance & cadre habilitant",
        description:
          "Le socle institutionnel, réglementaire et financier qui rend possible l'ensemble du portefeuille VITIB 2035.",
        zone: "Pôle direction & gouvernance, près de l'entrée principale",
      },
      en: {
        titre: "Strategy, governance & enabling framework",
        description:
          "The institutional, regulatory and financial foundation that makes the entire VITIB 2035 portfolio possible.",
        zone: "Governance & management hub, near the main entrance",
      },
    },
  },
  {
    id: 2,
    slug: "capital-humain-competences",
    color: "#F5A623",
    position: { x: -26, z: 6, top: 56, left: 24 },
    projectIds: ["03", "04"],
    content: {
      fr: {
        titre: "Capital humain & compétences numériques",
        description:
          "Former les talents techniques, professionnels et entrepreneuriaux dont l'écosystème a besoin.",
        zone: "Campus de formation",
      },
      en: {
        titre: "Human capital & digital skills",
        description:
          "Training the technical, professional and entrepreneurial talent the ecosystem needs.",
        zone: "Training campus",
      },
    },
  },
  {
    id: 3,
    slug: "infrastructures-numeriques",
    color: "#1F3B57",
    position: { x: 28, z: -14, top: 36, left: 78 },
    projectIds: ["05"],
    content: {
      fr: {
        titre: "Infrastructures numériques souveraines",
        description:
          "Data center, cybersécurité et traitement de données spatiales : le socle technique du hub régional.",
        zone: "Zone technique, hub d'infrastructures",
      },
      en: {
        titre: "Sovereign digital infrastructure",
        description:
          "Data center, cybersecurity and space data processing: the technical backbone of the regional hub.",
        zone: "Technical zone, infrastructure hub",
      },
    },
  },
  {
    id: 4,
    slug: "innovation-ia-industries",
    color: "#D98C0F",
    position: { x: 2, z: -2, top: 48, left: 52 },
    projectIds: ["06", "07", "08"],
    content: {
      fr: {
        titre: "Innovation, IA & industries technologiques",
        description:
          "Cluster d'IA, industries et services digitaux et Cité de l'Innovation et de la Culture, au cœur du technopôle.",
        zone: "Cité de l'Innovation, espace central et ouvert",
      },
      en: {
        titre: "Innovation, AI & technology industries",
        description:
          "AI cluster, digital industries and services, and the Innovation & Culture City, at the heart of the technopole.",
        zone: "Innovation City, central open space",
      },
    },
  },
  {
    id: 5,
    slug: "biotechnologies-sante",
    color: "#1F7A53",
    position: { x: -22, z: -24, top: 26, left: 28 },
    projectIds: ["09"],
    content: {
      fr: {
        titre: "Biotechnologies & santé",
        description:
          "Production pharmaceutique et vaccinale, recherche clinique et santé numérique.",
        zone: "Parc biotechnologique",
      },
      en: {
        titre: "Biotechnology & health",
        description:
          "Pharmaceutical and vaccine production, clinical research and digital health.",
        zone: "Biotechnology park",
      },
    },
  },
  {
    id: 6,
    slug: "ville-durable-climat",
    color: "#2F9E62",
    position: { x: 18, z: -34, top: 16, left: 68 },
    projectIds: ["10"],
    content: {
      fr: {
        titre: "Ville durable, environnement & résilience climatique",
        description:
          "Laboratoire vivant de la ville intelligente africaine et des technologies vertes.",
        zone: "Smart City Living Lab",
      },
      en: {
        titre: "Sustainable city, environment & climate resilience",
        description:
          "A living lab for the African smart city and green technologies.",
        zone: "Smart City Living Lab",
      },
    },
  },
  {
    id: 7,
    slug: "immobilier-attractivite",
    color: "#16469E",
    position: { x: -16, z: 30, top: 80, left: 34 },
    projectIds: ["11", "12"],
    content: {
      fr: {
        titre: "Immobilier d'affaires & attractivité",
        description:
          "Bureaux modernes et complexe hôtelier pour accueillir entreprises, institutions et délégations.",
        zone: "Entrée principale, quartier d'affaires et hôtelier",
      },
      en: {
        titre: "Business real estate & attractiveness",
        description:
          "Modern offices and a hotel complex to host companies, institutions and delegations.",
        zone: "Main entrance, business & hospitality district",
      },
    },
  },
];

export const getAxisBySlug = (slug: string) => axes.find((a) => a.slug === slug);
export const getAxisById = (id: number) => axes.find((a) => a.id === id);
