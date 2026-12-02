export type CatalogGroup =
  | "cobra"
  | "escorpiao"
  | "aranha"
  | "abelha"
  | "vespa"
  | "formiga"
  | "lagarta"
  | "lacraia";
export interface CatalogSource {
  title: string;
  url: string;
}
export interface CatalogAnimal {
  id: string;
  name: string;
  scientific: string;
  group: CatalogGroup;
  scope: "regional" | "ceara";
  occurrence: string;
  description: string;
  prevention: string;
  medicalImportance: boolean;
  sources: CatalogSource[];
}
export interface CatalogPhoto {
  src: string;
  author: string;
  source: string;
  license: string;
  licenseUrl: string;
  caption: string;
}
