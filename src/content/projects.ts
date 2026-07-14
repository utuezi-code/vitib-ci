import type { Project } from "./types";
import { getAxisById } from "./axes";

/**
 * DONNÉES DES 12 PROJETS — source de vérité : brief VITIB 2035 (section 8).
 * Ne pas inventer de données manquantes : les investissements non communiqués
 * sont marqués `montant: null` et affichés "À déterminer" / "To be determined".
 *
 * ⚠️ Écarts constatés entre les fiches projet (section 8, source de vérité)
 * et le tableau récapitulatif de synthèse (section 9 du brief, reproduit tel
 * quel dans `portfolioSummary.ts`) :
 *   - Projet 01 : fiche détaillée 58,3 Mds FCFA vs récapitulatif 51,3 Mds FCFA
 *   - Projet 02 : fiche détaillée 3,5 Mds FCFA vs récapitulatif "—" (non chiffré)
 *   - Projet 03 : fiche détaillée 550 000 000 FCFA vs récapitulatif 450 000 000 FCFA
 *   - Projet 04 : fiche détaillée 4,3 Mds FCFA (CAPEX+OPEX) vs récapitulatif 3 837 067 812 FCFA
 * Le total "≈127,8 Mds FCFA" du récapitulatif ne se reconstitue pas non plus
 * arithmétiquement à partir des lignes du même tableau. Ces écarts proviennent
 * du document source fourni par VITIB et doivent être validés par la Direction
 * Générale avant mise en production — ils ne sont pas corrigés/inventés ici.
 * Cette UI affiche donc les montants de la fiche projet (section 8) sur les
 * fiches détaillées, et reproduit le récapitulatif tel quel sur /portefeuille.
 */
export const projects: Project[] = [
  {
    id: "01",
    axeId: 1,
    slug: "strategie-developpement-vitib-2035",
    promoteur: "VITIB S.A",
    investissement: {
      montant: 58_300_000_000,
      montantLabel: { fr: "58,3 milliards FCFA", en: "FCFA 58.3 billion" },
      detail: {
        fr: "Coût de référence de la stratégie-cadre. Le tableau récapitulatif du portefeuille indique 51,3 Mds FCFA pour ce projet : écart à valider avec VITIB avant publication.",
        en: "Reference cost of the framework strategy. The portfolio summary table shows FCFA 51.3 billion for this project: discrepancy to be validated with VITIB before publication.",
      },
    },
    content: {
      fr: {
        titre: "Stratégie de développement du VITIB 2035",
        tags: ["Stratégie numérique", "Gouvernance", "Développement territorial", "Innovation"],
        emplacement: getAxisById(1)!.content.fr.zone,
        partenaires: [
          "Primature",
          "Ministère en charge du Numérique",
          "Ministère de l'Économie et des Finances",
          "Ministère du Plan et du Développement",
          "Partenaires techniques et financiers",
          "Secteur privé",
        ],
        cibles: ["Autorités nationales", "Investisseurs", "Entreprises technologiques", "Startups", "Universités et centres de recherche"],
        contexte:
          "La transformation numérique est aujourd'hui l'un des principaux moteurs de compétitivité, de diversification économique et de création d'emplois qualifiés. La Côte d'Ivoire dispose d'un atout stratégique majeur avec le VITIB, opérateur de la ZBTIC. L'intensification de la concurrence entre technopoles africaines rend indispensable une nouvelle phase de développement structurée à l'horizon 2035.",
        objectifs: [
          "Développer un écosystème technologique intégré et compétitif",
          "Mobiliser les investissements et partenariats stratégiques nécessaires au VITIB 2.0",
          "Renforcer les capacités nationales en innovation, recherche et compétences numériques",
          "Positionner durablement la Côte d'Ivoire comme principal hub technologique d'Afrique de l'Ouest",
        ],
        composantes: [
          "Cadre institutionnel et réglementaire",
          "Investissements et infrastructures",
          "Technopôles numériques",
          "Élaboration de la stratégie nationale d'innovation",
        ],
        impactStrategique:
          "Faire du VITIB l'infrastructure centrale d'exécution de la politique nationale d'innovation, catalyseur de l'investissement technologique et moteur de compétitivité et de souveraineté numérique de la Côte d'Ivoire.",
      },
      en: {
        titre: "VITIB 2035 Development Strategy",
        tags: ["Digital strategy", "Governance", "Territorial development", "Innovation"],
        emplacement: getAxisById(1)!.content.en.zone,
        partenaires: [
          "Office of the Prime Minister",
          "Ministry in charge of Digital Affairs",
          "Ministry of Economy and Finance",
          "Ministry of Planning and Development",
          "Technical and financial partners",
          "Private sector",
        ],
        cibles: ["National authorities", "Investors", "Technology companies", "Startups", "Universities and research centers"],
        contexte:
          "Digital transformation is today one of the main drivers of competitiveness, economic diversification and qualified job creation. Côte d'Ivoire holds a major strategic asset in VITIB, operator of the ZBTIC. Intensifying competition between African technopoles makes a new, structured development phase indispensable through 2035.",
        objectifs: [
          "Develop an integrated and competitive technology ecosystem",
          "Mobilize the investments and strategic partnerships required for VITIB 2.0",
          "Strengthen national capacities in innovation, research and digital skills",
          "Durably position Côte d'Ivoire as the leading technology hub in West Africa",
        ],
        composantes: [
          "Institutional and regulatory framework",
          "Investments and infrastructure",
          "Digital technopoles",
          "Development of the national innovation strategy",
        ],
        impactStrategique:
          "Make VITIB the central infrastructure for executing national innovation policy, a catalyst for technology investment, and a driver of competitiveness and digital sovereignty for Côte d'Ivoire.",
      },
    },
  },
  {
    id: "02",
    axeId: 1,
    slug: "cadre-institutionnel-reglementaire-financier",
    promoteur: "VITIB S.A",
    investissement: {
      montant: 3_500_000_000,
      montantLabel: { fr: "3,5 milliards FCFA", en: "FCFA 3.5 billion" },
    },
    content: {
      fr: {
        titre: "Cadre institutionnel, réglementaire & financier de l'innovation",
        tags: ["Cadre juridique", "Financement de l'innovation", "Écosystème entrepreneurial"],
        emplacement: getAxisById(1)!.content.fr.zone,
        partenaires: ["Autorités nationales", "Structures d'appui à l'entrepreneuriat", "Fonds d'investissement", "Partenaires techniques et financiers"],
        cibles: ["Start-up et porteurs de projets", "Investisseurs privés", "Écosystème national de l'innovation et de l'entrepreneuriat"],
        contexte:
          "Le déploiement des projets structurants du VITIB suppose un environnement juridique clarifié et des mécanismes de financement adaptés à l'écosystème d'innovation.",
        objectifs: [
          "Opérationnaliser le cadre institutionnel et réglementaire de l'innovation (statut et labellisation des start-up)",
          "Engager et structurer la participation des acteurs privés",
          "Mettre en place un cadre de financements adaptés",
        ],
        composantes: [
          "Cadre légal des start-up",
          "Dispositif de labellisation",
          "Mécanismes de mobilisation du secteur privé",
          "Fonds de soutien à l'innovation",
        ],
        impactStrategique:
          "Accélérer la mise en œuvre de l'ensemble du portefeuille VITIB grâce à un environnement juridique sécurisé et des financements mobilisables à court terme.",
      },
      en: {
        titre: "Institutional, Regulatory & Financial Framework for Innovation",
        tags: ["Legal framework", "Innovation financing", "Entrepreneurial ecosystem"],
        emplacement: getAxisById(1)!.content.en.zone,
        partenaires: ["National authorities", "Entrepreneurship support structures", "Investment funds", "Technical and financial partners"],
        cibles: ["Startups and project holders", "Private investors", "National innovation and entrepreneurship ecosystem"],
        contexte:
          "Deploying VITIB's structuring projects requires a clarified legal environment and financing mechanisms suited to the innovation ecosystem.",
        objectifs: [
          "Operationalize the institutional and regulatory framework for innovation (startup status and labeling)",
          "Engage and structure private-sector participation",
          "Set up a suitable financing framework",
        ],
        composantes: [
          "Legal framework for startups",
          "Labeling scheme",
          "Private-sector mobilization mechanisms",
          "Innovation support fund",
        ],
        impactStrategique:
          "Accelerate the rollout of the entire VITIB portfolio through a secure legal environment and financing that can be mobilized in the short term.",
      },
    },
  },
  {
    id: "03",
    axeId: 2,
    slug: "renforcement-competences",
    promoteur: "VITIB S.A",
    investissement: {
      montant: 550_000_000,
      montantLabel: { fr: "550 000 000 FCFA", en: "FCFA 550,000,000" },
      detail: {
        fr: "Le tableau récapitulatif du portefeuille indique 450 000 000 FCFA pour ce projet : écart à valider avec VITIB avant publication.",
        en: "The portfolio summary table shows FCFA 450,000,000 for this project: discrepancy to be validated with VITIB before publication.",
      },
    },
    content: {
      fr: {
        titre: "Renforcement des compétences techniques, professionnelles & entrepreneuriales",
        tags: ["Formation supérieure", "Numérique", "Innovation"],
        emplacement: getAxisById(2)!.content.fr.zone,
        partenaires: ["Institut National Polytechnique Félix Houphouët-Boigny (INP-HB)", "Université Mohamed VI Polytechnique de Benguerir (UM6P)", "EONIA Academy", "Valoores AFRICOR"],
        cibles: ["Jeunes et étudiants", "Professionnels en activité", "Startups et porteurs de projets", "Administrations et entreprises"],
        contexte:
          "Le VITIB développe une offre diversifiée de formations pour répondre aux besoins immédiats du marché en compétences techniques, professionnelles et entrepreneuriales (cybersécurité, innovation, métiers du numérique).",
        objectifs: [
          "Déployer des formations spécialisées et certifiantes",
          "Renforcer l'employabilité des bénéficiaires",
          "Développer la formation continue",
          "Soutenir l'entrepreneuriat et l'innovation",
          "Positionner le VITIB comme référence en formation appliquée",
        ],
        composantes: [
          "Formations techniques spécialisées (cybersécurité, agritech, data/IA)",
          "Formation continue et executive education",
          "Bootcamps et programmes certifiants",
          "Renforcement des capacités entrepreneuriales (STARGATE/UM6P)",
          "Aménagement des espaces de formation",
        ],
        impactStrategique: "Doter le VITIB, à cinq ans, d'un portefeuille structuré de formations adaptées aux besoins du marché.",
      },
      en: {
        titre: "Strengthening Technical, Professional & Entrepreneurial Skills",
        tags: ["Higher education", "Digital", "Innovation"],
        emplacement: getAxisById(2)!.content.en.zone,
        partenaires: ["Institut National Polytechnique Félix Houphouët-Boigny (INP-HB)", "Université Mohamed VI Polytechnique de Benguerir (UM6P)", "EONIA Academy", "Valoores AFRICOR"],
        cibles: ["Youth and students", "Working professionals", "Startups and project holders", "Government and businesses"],
        contexte:
          "VITIB is developing a diversified training offer to meet the market's immediate need for technical, professional and entrepreneurial skills (cybersecurity, innovation, digital professions).",
        objectifs: [
          "Deploy specialized, certified training programs",
          "Strengthen beneficiaries' employability",
          "Develop continuing education",
          "Support entrepreneurship and innovation",
          "Position VITIB as a reference in applied training",
        ],
        composantes: [
          "Specialized technical training (cybersecurity, agritech, data/AI)",
          "Continuing education and executive education",
          "Bootcamps and certificate programs",
          "Entrepreneurial capacity building (STARGATE/UM6P)",
          "Development of training facilities",
        ],
        impactStrategique: "Give VITIB, within five years, a structured training portfolio suited to market needs.",
      },
    },
  },
  {
    id: "04",
    axeId: 2,
    slug: "ecole-42-vitib",
    promoteur: "VITIB S.A",
    investissement: {
      montant: 4_300_000_000,
      montantLabel: { fr: "4,3 milliards FCFA", en: "FCFA 4.3 billion" },
      detail: {
        fr: "CAPEX : 2,6 Mds FCFA ; OPEX : 1,7 Mds FCFA (estimations préliminaires). Le tableau récapitulatif du portefeuille indique 3 837 067 812 FCFA pour ce projet : écart à valider avec VITIB avant publication.",
        en: "CAPEX: FCFA 2.6 billion; OPEX: FCFA 1.7 billion (preliminary estimates). The portfolio summary table shows FCFA 3,837,067,812 for this project: discrepancy to be validated with VITIB before publication.",
      },
    },
    content: {
      fr: {
        titre: "Implantation d'une École 42 au VITIB",
        tags: ["Formation supérieure", "Numérique", "Innovation"],
        emplacement: getAxisById(2)!.content.fr.zone,
        partenaires: ["Réseau 42", "Fondation Magic System"],
        cibles: ["Jeunes ivoiriens à fort potentiel", "Jeunes sans parcours académique classique", "Entreprises en recherche de talents numériques"],
        contexte:
          "Modèle innovant fondé sur l'apprentissage par projets, l'autonomie, la collaboration entre pairs et l'accessibilité sans condition de diplôme.",
        objectifs: [
          "Former des jeunes aux métiers numériques à forte employabilité",
          "Réduire le déficit de compétences techniques",
          "Favoriser l'insertion professionnelle et l'entrepreneuriat technologique",
          "Accroître l'attractivité de la Côte d'Ivoire comme hub régional de compétences",
        ],
        composantes: [
          "Aménagement et équipement du campus",
          "Mise en place du cadre de gouvernance",
          "Mobilisation des partenaires techniques et financiers",
          "Lancement progressif des premières cohortes (phase immersive « Piscine »)",
        ],
        impactStrategique:
          "Former 1 200 jeunes à l'horizon de cinq ans, constituant un vivier de talents numériques et consolidant le VITIB comme technopôle de référence.",
      },
      en: {
        titre: "Establishing a 42 School Campus at VITIB",
        tags: ["Higher education", "Digital", "Innovation"],
        emplacement: getAxisById(2)!.content.en.zone,
        partenaires: ["42 Network", "Magic System Foundation"],
        cibles: ["High-potential Ivorian youth", "Young people outside traditional academic paths", "Companies seeking digital talent"],
        contexte:
          "An innovative model based on project-based learning, autonomy, peer-to-peer collaboration, and accessibility with no diploma requirement.",
        objectifs: [
          "Train young people for highly employable digital professions",
          "Reduce the technical skills gap",
          "Foster professional integration and tech entrepreneurship",
          "Increase Côte d'Ivoire's attractiveness as a regional skills hub",
        ],
        composantes: [
          "Campus development and equipment",
          "Setting up the governance framework",
          "Mobilizing technical and financial partners",
          "Progressive launch of the first cohorts (immersive \"Piscine\" phase)",
        ],
        impactStrategique:
          "Train 1,200 young people within five years, building a pool of digital talent and consolidating VITIB as a leading technopole.",
      },
    },
  },
  {
    id: "05",
    axeId: 3,
    slug: "hub-infrastructures-numeriques",
    promoteur: "VITIB S.A",
    investissement: {
      montant: 33_000_000_000,
      montantLabel: { fr: "33 milliards FCFA", en: "FCFA 33 billion" },
    },
    content: {
      fr: {
        titre: "Hub d'infrastructures numériques du VITIB",
        tags: ["Infrastructures numériques", "Cloud", "Cybersécurité", "Spatial"],
        emplacement: getAxisById(3)!.content.fr.zone,
        partenaires: ["PPP", "Investisseurs privés", "Partenaires techniques et financiers (BAD, BOAD, BIDC)"],
        cibles: ["Administrations publiques et organisations intergouvernementales", "Banques et institutions financières", "Entreprises tech et opérateurs télécoms", "Startups et PME numériques"],
        contexte:
          "La région manque d'infrastructures numériques de qualité internationale pour héberger les services critiques des gouvernements, banques, entreprises et organisations régionales. Le VITIB est positionné comme nœud pilote d'un réseau national.",
        objectifs: [
          "Développer un data center souverain de qualité internationale",
          "Mettre en place un centre de cybersécurité et de confiance numérique",
          "Créer un centre de traitement de données satellitaires et géospatiales",
          "Positionner le VITIB comme hub technologique de référence",
        ],
        composantes: [
          "Africa Cloud & Data Center Hub (Tier III+, cloud souverain)",
          "Cybersecurity & Digital Trust Center (SOC national 24/7)",
          "Satellite & Space Data Processing Center",
        ],
        impactStrategique:
          "Renforcer l'attractivité régionale, créer des emplois qualifiés et consolider la souveraineté technologique et numérique de la Côte d'Ivoire.",
      },
      en: {
        titre: "VITIB Digital Infrastructure Hub",
        tags: ["Digital infrastructure", "Cloud", "Cybersecurity", "Space"],
        emplacement: getAxisById(3)!.content.en.zone,
        partenaires: ["PPP", "Private investors", "Technical and financial partners (AfDB, BOAD, EBID)"],
        cibles: ["Public administrations and intergovernmental organizations", "Banks and financial institutions", "Tech companies and telecom operators", "Digital startups and SMEs"],
        contexte:
          "The region lacks internationally-graded digital infrastructure to host the critical services of governments, banks, businesses and regional organizations. VITIB is positioned as the pilot node of a national network.",
        objectifs: [
          "Develop an internationally-graded sovereign data center",
          "Establish a cybersecurity and digital trust center",
          "Create a satellite and geospatial data processing center",
          "Position VITIB as a leading technology hub",
        ],
        composantes: [
          "Africa Cloud & Data Center Hub (Tier III+, sovereign cloud)",
          "Cybersecurity & Digital Trust Center (24/7 national SOC)",
          "Satellite & Space Data Processing Center",
        ],
        impactStrategique:
          "Strengthen regional attractiveness, create qualified jobs, and consolidate Côte d'Ivoire's technological and digital sovereignty.",
      },
    },
  },
  {
    id: "06",
    axeId: 4,
    slug: "ia-innovation",
    promoteur: "VITIB S.A",
    investissement: {
      montant: 14_000_000_000,
      montantLabel: { fr: "14 milliards FCFA", en: "FCFA 14 billion" },
      detail: {
        fr: "AI & DeepTech Campus (5 Mds) ; African Language AI Lab (2 Mds) ; Smart Mobility & Autonomous Systems Lab (4 Mds) ; Blockchain & FinTech Innovation Hub (3 Mds).",
        en: "AI & DeepTech Campus (FCFA 5bn); African Language AI Lab (FCFA 2bn); Smart Mobility & Autonomous Systems Lab (FCFA 4bn); Blockchain & FinTech Innovation Hub (FCFA 3bn).",
      },
    },
    content: {
      fr: {
        titre: "IA & Innovation",
        tags: ["Intelligence artificielle", "Innovation", "Fintech", "Mobilité intelligente"],
        emplacement: getAxisById(4)!.content.fr.zone,
        partenaires: ["PPP", "Investisseurs privés", "Partenaires académiques et technologiques"],
        cibles: ["Étudiants, chercheurs et professionnels de la tech", "Startups tech", "Banques et institutions financières", "Entreprises en transformation numérique", "Administrations"],
        contexte:
          "La région dispose d'un vivier de talents et d'une demande croissante en solutions IA, fintech et mobilité intelligente, mais manque d'écosystèmes structurés.",
        objectifs: [
          "Créer un cluster d'innovation dédié à l'IA et aux technologies de rupture",
          "Intégrer formation, R&D, incubation et commercialisation",
          "Adapter les solutions aux réalités africaines",
          "Positionner la Côte d'Ivoire comme hub d'innovation régional",
        ],
        composantes: [
          "AI & DeepTech Campus (5 Mds)",
          "African Language AI Lab (2 Mds)",
          "Smart Mobility & Autonomous Systems Lab (4 Mds)",
          "Blockchain & FinTech Innovation Hub (3 Mds)",
        ],
        impactStrategique: "Structurer un écosystème complet d'innovation produisant des solutions adaptées aux réalités africaines.",
      },
      en: {
        titre: "AI & Innovation",
        tags: ["Artificial intelligence", "Innovation", "Fintech", "Smart mobility"],
        emplacement: getAxisById(4)!.content.en.zone,
        partenaires: ["PPP", "Private investors", "Academic and technology partners"],
        cibles: ["Students, researchers and tech professionals", "Tech startups", "Banks and financial institutions", "Companies undergoing digital transformation", "Government"],
        contexte:
          "The region has a pool of talent and growing demand for AI, fintech and smart-mobility solutions, but lacks structured ecosystems.",
        objectifs: [
          "Create an innovation cluster dedicated to AI and breakthrough technologies",
          "Integrate training, R&D, incubation and commercialization",
          "Adapt solutions to African realities",
          "Position Côte d'Ivoire as a regional innovation hub",
        ],
        composantes: [
          "AI & DeepTech Campus (FCFA 5bn)",
          "African Language AI Lab (FCFA 2bn)",
          "Smart Mobility & Autonomous Systems Lab (FCFA 4bn)",
          "Blockchain & FinTech Innovation Hub (FCFA 3bn)",
        ],
        impactStrategique: "Build a complete innovation ecosystem producing solutions adapted to African realities.",
      },
    },
  },
  {
    id: "07",
    axeId: 4,
    slug: "industries-services-digitaux",
    promoteur: "VITIB S.A",
    investissement: {
      montant: 15_000_000_000,
      montantLabel: { fr: "15 milliards FCFA", en: "FCFA 15 billion" },
      detail: {
        fr: "Africa BPO & Shared Services Hub (3 Mds) ; Software Engineering & SaaS Factory (2 Mds) ; Electronics Assembly & Smart Devices Plant (10 Mds).",
        en: "Africa BPO & Shared Services Hub (FCFA 3bn); Software Engineering & SaaS Factory (FCFA 2bn); Electronics Assembly & Smart Devices Plant (FCFA 10bn).",
      },
    },
    content: {
      fr: {
        titre: "Industries & Services digitaux",
        tags: ["BPO", "Développement logiciel", "Électronique", "Services IT"],
        emplacement: getAxisById(4)!.content.fr.zone,
        partenaires: ["PPP", "Investisseurs industriels et de services", "Donneurs d'ordre internationaux"],
        cibles: ["Entreprises internationales cherchant à externaliser en zone francophone", "Ingénieurs logiciels", "Marchés régionaux CEDEAO", "Investisseurs industriels du numérique"],
        contexte:
          "L'Afrique de l'Ouest dispose d'atouts compétitifs majeurs (vivier de talents francophones, coûts attractifs) mais importe la quasi-totalité de ses équipements électroniques et externalise peu ses services IT.",
        objectifs: [
          "Créer un cluster d'industries et services digitaux compétitif à l'échelle internationale",
          "Combiner BPO, développement logiciel exportable et assemblage électronique",
          "Diversifier l'économie ivoirienne",
          "Créer des emplois qualifiés à grande échelle",
        ],
        composantes: [
          "Africa BPO & Shared Services Hub (3 Mds)",
          "Software Engineering & SaaS Factory (2 Mds)",
          "Electronics Assembly & Smart Devices Plant (10 Mds)",
        ],
        impactStrategique:
          "Créer massivement des emplois qualifiés, diversifier les exportations ivoiriennes, réduire la dépendance aux importations électroniques.",
      },
      en: {
        titre: "Digital Industries & Services",
        tags: ["BPO", "Software development", "Electronics", "IT services"],
        emplacement: getAxisById(4)!.content.en.zone,
        partenaires: ["PPP", "Industrial and services investors", "International outsourcing clients"],
        cibles: ["International companies seeking to outsource in the francophone zone", "Software engineers", "Regional ECOWAS markets", "Digital industrial investors"],
        contexte:
          "West Africa has major competitive advantages (a pool of francophone talent, attractive costs) but imports nearly all of its electronic equipment and outsources very little of its IT services.",
        objectifs: [
          "Create an internationally competitive digital industries and services cluster",
          "Combine BPO, exportable software development and electronics assembly",
          "Diversify the Ivorian economy",
          "Create qualified jobs at scale",
        ],
        composantes: [
          "Africa BPO & Shared Services Hub (FCFA 3bn)",
          "Software Engineering & SaaS Factory (FCFA 2bn)",
          "Electronics Assembly & Smart Devices Plant (FCFA 10bn)",
        ],
        impactStrategique:
          "Create qualified jobs at scale, diversify Ivorian exports, and reduce dependence on electronics imports.",
      },
    },
  },
  {
    id: "08",
    axeId: 4,
    slug: "cite-innovation-culture",
    promoteur: "VITIB S.A",
    investissement: {
      montant: 100_000_000_000,
      montantLabel: { fr: "100 milliards FCFA", en: "FCFA 100 billion" },
    },
    content: {
      fr: {
        titre: "Cité de l'Innovation & de la Culture",
        tags: ["Innovation technologique", "Industries culturelles et créatives", "Numérique"],
        emplacement: getAxisById(4)!.content.fr.zone,
        partenaires: ["Partenaires technologiques, culturels et académiques", "Investisseurs privés"],
        cibles: ["Créateurs et artistes", "Startups culturelles et créatives", "Chercheurs et développeurs", "Jeunes talents", "Partenaires culturels internationaux"],
        contexte:
          "La convergence entre innovation technologique et industries culturelles et créatives constitue un levier de différenciation pour le VITIB.",
        objectifs: [
          "Développer un pôle intégré innovation/industries culturelles",
          "Favoriser les synergies technologie-création-entrepreneuriat",
          "Valoriser le patrimoine culturel ivoirien via le numérique",
          "Renforcer l'attractivité internationale du VITIB",
        ],
        composantes: [
          "Espaces dédiés aux industries culturelles et créatives (audiovisuel, jeu vidéo, animation, musique, design)",
          "Laboratoires de création et espaces collaboratifs",
          "Programmes d'accompagnement des startups culturelles",
          "Événements liés à l'innovation et à la culture",
        ],
        impactStrategique:
          "Renforcer le positionnement du VITIB comme vitrine technologique et créative, lieu d'accueil de grands événements internationaux.",
      },
      en: {
        titre: "Innovation & Culture City",
        tags: ["Technology innovation", "Cultural and creative industries", "Digital"],
        emplacement: getAxisById(4)!.content.en.zone,
        partenaires: ["Technology, cultural and academic partners", "Private investors"],
        cibles: ["Creators and artists", "Cultural and creative startups", "Researchers and developers", "Young talent", "International cultural partners"],
        contexte:
          "The convergence of technology innovation with cultural and creative industries is a differentiation lever for VITIB.",
        objectifs: [
          "Develop an integrated innovation/cultural industries hub",
          "Foster technology-creation-entrepreneurship synergies",
          "Showcase Ivorian cultural heritage through digital technology",
          "Strengthen VITIB's international attractiveness",
        ],
        composantes: [
          "Spaces dedicated to cultural and creative industries (audiovisual, video games, animation, music, design)",
          "Creation labs and collaborative spaces",
          "Support programs for cultural startups",
          "Innovation- and culture-related events",
        ],
        impactStrategique:
          "Strengthen VITIB's positioning as a technology and creative showcase, and a venue for major international events.",
      },
    },
  },
  {
    id: "09",
    axeId: 5,
    slug: "biotech-sante",
    promoteur: "VITIB S.A",
    investissement: {
      montant: 49_000_000_000,
      montantLabel: { fr: "49 milliards FCFA", en: "FCFA 49 billion" },
      detail: {
        fr: "Biotech & Pharma Industrial Park, normes GMP (25 Mds) ; Vaccine & Biologics Production Unit (15 Mds) ; Clinical Research & Trials Center, standards ICH/GCP (5 Mds) ; Digital Health & Telemedicine Platform (4 Mds).",
        en: "Biotech & Pharma Industrial Park, GMP standards (FCFA 25bn); Vaccine & Biologics Production Unit (FCFA 15bn); Clinical Research & Trials Center, ICH/GCP standards (FCFA 5bn); Digital Health & Telemedicine Platform (FCFA 4bn).",
      },
    },
    content: {
      fr: {
        titre: "Biotech & Santé",
        tags: ["Biotechnologies", "Industrie pharmaceutique", "Santé numérique", "Recherche médicale"],
        emplacement: getAxisById(5)!.content.fr.zone,
        partenaires: ["PPP", "Investisseurs industriels privés", "Partenariats publics-internationaux (OMS, Gavi, Union Africaine)"],
        cibles: ["Ministères de la santé et organisations intergouvernementales (OMS, CEDEAO, UA)", "Groupes pharmaceutiques et biotech", "Institutions de recherche médicale", "Fonds d'investissement en santé"],
        contexte:
          "L'Afrique importe plus de 90 % de ses médicaments et vaccins, une vulnérabilité révélée par la pandémie de COVID-19. Le VITIB, de par sa vocation biotechnologique, est le site idéal pour un cluster santé intégré.",
        objectifs: [
          "Développer un cluster biotech et santé de référence en Afrique de l'Ouest",
          "Intégrer production pharmaceutique/vaccinale, recherche clinique et santé numérique",
          "Contribuer à la souveraineté sanitaire africaine",
          "Améliorer l'accès aux soins",
        ],
        composantes: [
          "Biotech & Pharma Industrial Park, normes GMP (25 Mds)",
          "Vaccine & Biologics Production Unit (15 Mds)",
          "Clinical Research & Trials Center, standards ICH/GCP (5 Mds)",
          "Digital Health & Telemedicine Platform (4 Mds)",
        ],
        impactStrategique:
          "Contribuer à la souveraineté sanitaire et vaccinale africaine, réduire les coûts de santé, créer des emplois industriels et scientifiques hautement qualifiés.",
      },
      en: {
        titre: "Biotech & Health",
        tags: ["Biotechnology", "Pharmaceutical industry", "Digital health", "Medical research"],
        emplacement: getAxisById(5)!.content.en.zone,
        partenaires: ["PPP", "Private industrial investors", "Public-international partnerships (WHO, Gavi, African Union)"],
        cibles: ["Ministries of health and intergovernmental organizations (WHO, ECOWAS, AU)", "Pharmaceutical and biotech groups", "Medical research institutions", "Health investment funds"],
        contexte:
          "Africa imports more than 90% of its medicines and vaccines, a vulnerability exposed by the COVID-19 pandemic. VITIB, given its biotechnology vocation, is the ideal site for an integrated health cluster.",
        objectifs: [
          "Develop a leading biotech and health cluster in West Africa",
          "Integrate pharmaceutical/vaccine production, clinical research and digital health",
          "Contribute to African health sovereignty",
          "Improve access to care",
        ],
        composantes: [
          "Biotech & Pharma Industrial Park, GMP standards (FCFA 25bn)",
          "Vaccine & Biologics Production Unit (FCFA 15bn)",
          "Clinical Research & Trials Center, ICH/GCP standards (FCFA 5bn)",
          "Digital Health & Telemedicine Platform (FCFA 4bn)",
        ],
        impactStrategique:
          "Contribute to African health and vaccine sovereignty, reduce health costs, and create highly qualified industrial and scientific jobs.",
      },
    },
  },
  {
    id: "10",
    axeId: 6,
    slug: "smart-city-rd",
    promoteur: "VITIB S.A",
    investissement: {
      montant: 9_000_000_000,
      montantLabel: { fr: "9 milliards FCFA", en: "FCFA 9 billion" },
      detail: {
        fr: "Smart City Living Lab — IoT, mobilité connectée, énergie et services urbains numériques (5 Mds) ; Green Tech & Climate Innovation Center — technologies vertes, énergies renouvelables (4 Mds).",
        en: "Smart City Living Lab — IoT, connected mobility, energy and digital urban services (FCFA 5bn); Green Tech & Climate Innovation Center — green technologies, renewable energy (FCFA 4bn).",
      },
    },
    content: {
      fr: {
        titre: "Smart City & R&D",
        tags: ["Ville intelligente", "Technologies vertes", "Climat", "R&D"],
        emplacement: getAxisById(6)!.content.fr.zone,
        partenaires: ["PPP", "Financements climatiques internationaux (Fonds Vert Climat, AFD, Banque Mondiale)"],
        cibles: ["Collectivités locales et administrations municipales africaines", "Ministères de l'environnement/énergie/urbanisme", "Entreprises de services urbains", "Fonds climatiques et investisseurs impact"],
        contexte:
          "Les villes africaines connaissent une urbanisation rapide et des défis croissants en mobilité, énergie, eau et services urbains, dans un contexte d'enjeux climatiques majeurs.",
        objectifs: [
          "Transformer le VITIB en laboratoire vivant de la ville intelligente et durable africaine",
          "Déployer des solutions Smart City innovantes",
          "Développer des technologies vertes adaptées aux défis climatiques locaux",
          "Former les talents technologiques de demain",
        ],
        composantes: [
          "Smart City Living Lab — IoT, mobilité connectée, énergie et services urbains numériques (5 Mds)",
          "Green Tech & Climate Innovation Center — technologies vertes, énergies renouvelables (4 Mds)",
        ],
        impactStrategique:
          "Créer un modèle Smart City africain exportable, renforcer la résilience climatique régionale, attirer les financements verts internationaux.",
      },
      en: {
        titre: "Smart City & R&D",
        tags: ["Smart city", "Green technology", "Climate", "R&D"],
        emplacement: getAxisById(6)!.content.en.zone,
        partenaires: ["PPP", "International climate financing (Green Climate Fund, AFD, World Bank)"],
        cibles: ["Local governments and African municipal administrations", "Ministries of environment/energy/urban planning", "Urban services companies", "Climate funds and impact investors"],
        contexte:
          "African cities are experiencing rapid urbanization and growing challenges in mobility, energy, water and urban services, against a backdrop of major climate issues.",
        objectifs: [
          "Transform VITIB into a living lab for the sustainable African smart city",
          "Deploy innovative Smart City solutions",
          "Develop green technologies suited to local climate challenges",
          "Train tomorrow's technology talent",
        ],
        composantes: [
          "Smart City Living Lab — IoT, connected mobility, energy and digital urban services (FCFA 5bn)",
          "Green Tech & Climate Innovation Center — green technologies, renewable energy (FCFA 4bn)",
        ],
        impactStrategique:
          "Create an exportable African Smart City model, strengthen regional climate resilience, and attract international green financing.",
      },
    },
  },
  {
    id: "11",
    axeId: 7,
    slug: "parc-immobilier-bureaux",
    promoteur: "VITIB S.A",
    investissement: {
      montant: null,
      montantLabel: { fr: "À déterminer", en: "To be determined" },
      detail: {
        fr: "À consolider selon le programme immobilier retenu.",
        en: "To be consolidated depending on the real-estate program selected.",
      },
    },
    content: {
      fr: {
        titre: "Développement d'un parc immobilier de bureaux",
        tags: ["Immobilier d'affaires", "Aménagement", "Services"],
        emplacement: getAxisById(7)!.content.fr.zone,
        partenaires: ["Investisseurs immobiliers privés", "Opérateurs de gestion", "Partenaires financiers (PPP)"],
        cibles: ["Entreprises technologiques et de services", "Administrations et institutions", "Organisations régionales", "Investisseurs immobiliers"],
        contexte:
          "Le développement des clusters technologiques, numériques et biotechnologiques du VITIB génère une demande croissante en espaces de bureaux modernes.",
        objectifs: [
          "Construire des immeubles de bureaux aux standards internationaux",
          "Accroître la capacité d'accueil d'entreprises, d'administrations et d'institutions",
          "Valoriser le foncier et les infrastructures",
          "Générer des revenus locatifs récurrents",
        ],
        composantes: [
          "Construction d'immeubles de bureaux modernes",
          "Aménagement des espaces communs et de services",
          "Mise à niveau des infrastructures techniques (électricité, eau, connectivité haut débit)",
          "Gestion locative et exploitation",
        ],
        impactStrategique:
          "Augmenter la capacité d'accueil d'entreprises et d'investisseurs, générer des revenus récurrents, densifier et valoriser le foncier.",
      },
      en: {
        titre: "Development of an Office Real-Estate Park",
        tags: ["Business real estate", "Development", "Services"],
        emplacement: getAxisById(7)!.content.en.zone,
        partenaires: ["Private real-estate investors", "Management operators", "Financial partners (PPP)"],
        cibles: ["Technology and services companies", "Government and institutions", "Regional organizations", "Real-estate investors"],
        contexte:
          "The growth of VITIB's technology, digital and biotechnology clusters is generating rising demand for modern office space.",
        objectifs: [
          "Build office buildings to international standards",
          "Increase capacity to host companies, government bodies and institutions",
          "Add value to land and infrastructure",
          "Generate recurring rental income",
        ],
        composantes: [
          "Construction of modern office buildings",
          "Development of common areas and services",
          "Upgrade of technical infrastructure (electricity, water, broadband connectivity)",
          "Rental management and operations",
        ],
        impactStrategique:
          "Increase capacity to host companies and investors, generate recurring revenue, and densify and add value to the land.",
      },
    },
  },
  {
    id: "12",
    axeId: 7,
    slug: "complexe-hotelier",
    promoteur: "VITIB S.A",
    investissement: {
      montant: 3_500_000_000,
      montantLabel: { fr: "3,5 milliards FCFA", en: "FCFA 3.5 billion" },
      detail: {
        fr: "Schéma BOT (Build-Operate-Transfer), 20 à 25 ans, investissement intégralement privé.",
        en: "BOT scheme (Build-Operate-Transfer), 20 to 25 years, fully private investment.",
      },
    },
    content: {
      fr: {
        titre: "Complexe hôtelier",
        tags: ["Hôtellerie", "Tourisme d'affaires", "PPP"],
        emplacement: getAxisById(7)!.content.fr.zone,
        partenaires: ["Opérateurs hôteliers nationaux et internationaux (schéma BOT)"],
        cibles: ["Délégations institutionnelles (CEDEAO, OOAS, organisations africaines)", "Investisseurs et hommes d'affaires en visite", "Participants aux conférences", "Opérateurs hôteliers"],
        contexte:
          "Le VITIB accueille une activité institutionnelle, académique et d'affaires en forte croissance. Le complexe hôtelier existant ne répond plus aux standards attendus.",
        objectifs: [
          "Transformer le complexe existant en établissement 3 étoiles plus aux standards internationaux",
          "Améliorer l'offre d'hébergement",
          "Renforcer l'attractivité du site",
          "Générer des revenus récurrents durables",
        ],
        composantes: [
          "Rénovation complète des chambres, suites et espaces communs",
          "Modernisation des salles de conférence et de l'amphithéâtre",
          "Rénovation du restaurant et espaces de restauration diversifiés",
          "Aménagement d'espaces de loisirs (piscine, fitness, espaces verts)",
          "Mise à niveau des infrastructures techniques",
        ],
        impactStrategique: "Renforcer l'attractivité du VITIB pour les institutions et investisseurs régionaux, développer le tourisme d'affaires.",
      },
      en: {
        titre: "Hotel Complex",
        tags: ["Hospitality", "Business tourism", "PPP"],
        emplacement: getAxisById(7)!.content.en.zone,
        partenaires: ["National and international hotel operators (BOT scheme)"],
        cibles: ["Institutional delegations (ECOWAS, WAHO, African organizations)", "Visiting investors and business people", "Conference participants", "Hotel operators"],
        contexte:
          "VITIB hosts a fast-growing volume of institutional, academic and business activity. The existing hotel complex no longer meets expected standards.",
        objectifs: [
          "Upgrade the existing complex to an international-standard 3-star-plus establishment",
          "Improve the accommodation offer",
          "Strengthen the site's attractiveness",
          "Generate sustainable recurring revenue",
        ],
        composantes: [
          "Complete renovation of rooms, suites and common areas",
          "Modernization of conference rooms and the amphitheater",
          "Renovation of the restaurant and diversified dining spaces",
          "Development of leisure spaces (pool, fitness, green areas)",
          "Upgrade of technical infrastructure",
        ],
        impactStrategique: "Strengthen VITIB's attractiveness to regional institutions and investors, and develop business tourism.",
      },
    },
  },
];

export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const getProjectById = (id: string) => projects.find((p) => p.id === id);
export const getProjectsByAxis = (axeId: number) => projects.filter((p) => p.axeId === axeId);
