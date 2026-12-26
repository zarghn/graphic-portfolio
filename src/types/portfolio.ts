export type DisciplineId =
  | "graphic-design"
  | "ui-ux-design"
  | "digital-painting"
  | "photography";

export type KeymodeArtDirection = "dark" | "light";

export interface PaletteToken {
  hex: string;
  label: string;
  role: string;
}

export interface ProjectRecord {
  id: string;
  title: string;
  titleFa: string;
  discipline: DisciplineId;
  subCategory: string;
  year: number;
  summary: string;
  summaryFa: string;
  role: string;
  stack: string[];
  highlights: string[];
  tagsFa: string[];
  liveUrl?: string;
  prototypePath?: string;
  uxIndex?: number;
}

export interface RagDocument {
  id: string;
  title: string;
  titleFa: string;
  category: string;
  tags: string[];
  body: string;
  bodyFa: string;
  uxIndex?: number;
  url?: string;
}

export interface RagHit {
  doc: RagDocument;
  score: number;
}
