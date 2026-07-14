/** Shared content types for the bilingual (FR/EN) VITIB 2035 content layer. */

export type Lang = "fr" | "en";

export type Localized<T> = {
  fr: T;
  en: T;
};

export interface AxisLocalized {
  titre: string;
  description: string;
  zone: string;
}

/** Position used both for the 3D hotspot placement and the 2D fallback map (percentages). */
export interface MapPosition {
  /** 3D world coordinates on the ground plane. */
  x: number;
  z: number;
  /** 2D fallback map position, in percent (0-100) from top-left. */
  top: number;
  left: number;
}

export interface Axis {
  id: number;
  slug: string;
  color: string;
  position: MapPosition;
  projectIds: string[];
  content: Localized<AxisLocalized>;
}

export interface Investissement {
  /** Numeric amount in FCFA when known, for sorting/summing. Null when undetermined. */
  montant: number | null;
  montantLabel: Localized<string>;
  detail?: Localized<string>;
}

export interface ProjectLocalized {
  titre: string;
  tags: string[];
  emplacement: string;
  partenaires: string[];
  cibles: string[];
  contexte: string;
  objectifs: string[];
  composantes: string[];
  impactStrategique: string;
}

export interface Project {
  id: string;
  axeId: number;
  slug: string;
  promoteur: string;
  investissement: Investissement;
  content: Localized<ProjectLocalized>;
}

export interface KeyFigure {
  id: string;
  value: string;
  label: Localized<string>;
  highlight?: boolean;
}
