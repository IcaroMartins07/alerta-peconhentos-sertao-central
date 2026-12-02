import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  animalCatalog,
  catalogGroups,
  filterCatalog,
} from "@/lib/animal-catalog";
import { catalogPhotos } from "@/lib/catalog-photos";
describe("Catálogo de peçonhentos", () => {
  it("mantém identificadores únicos e fontes públicas em todas as fichas", () => {
    expect(new Set(animalCatalog.map((animal) => animal.id)).size).toBe(
      animalCatalog.length,
    );
    for (const animal of animalCatalog) {
      expect(animal.sources.length).toBeGreaterThan(0);
      expect(catalogGroups.some((group) => group.id === animal.group)).toBe(
        true,
      );
      for (const source of animal.sources)
        expect(new URL(source.url).protocol).toBe("https:");
    }
  });
  it("busca ignora acentos e procura nomes científicos", () => {
    expect(filterCatalog("all", "escorpiao").length).toBeGreaterThan(0);
    expect(filterCatalog("all", " Bothrops erythromelas ")).toHaveLength(1);
    expect(filterCatalog("all", "TITYUS")).toHaveLength(5);
  });
  it("combina categoria e busca sem misturar outros grupos", () => {
    expect(filterCatalog("cobra", "")).toHaveLength(8);
    expect(filterCatalog("aranha", "Tityus")).toEqual([]);
  });
  it("não apresenta registros estaduais como confirmação regional", () => {
    const regional = filterCatalog("all", "", "regional");
    expect(regional.every((animal) => animal.scope === "regional")).toBe(true);
    expect(regional.some((animal) => animal.id === "tityus-confluens")).toBe(
      false,
    );
  });
  it("fotografias mantêm crédito, licença e vínculo com a ficha", () => {
    for (const [id, photo] of Object.entries(catalogPhotos)) {
      expect(animalCatalog.some((animal) => animal.id === id)).toBe(true);
      expect(photo.author.length).toBeGreaterThan(0);
      expect(photo.licenseUrl).toMatch(/^https:\/\/creativecommons.org\//);
      expect(new URL(photo.source).protocol).toBe("https:");
      expect([
        "commons.wikimedia.org",
        "doi.org",
        "checklist.pensoft.net",
        "pmc.ncbi.nlm.nih.gov",
      ]).toContain(new URL(photo.source).hostname);
      expect(photo.src).toMatch(/^\/images\/catalogo\//);
    }
  });
  it("todas as fichas possuem uma imagem local disponível", () => {
    for (const animal of animalCatalog) {
      const photo = catalogPhotos[animal.id];
      expect(photo, animal.id).toBeDefined();
      expect(existsSync(join(process.cwd(), "public", photo.src)), animal.id).toBe(
        true,
      );
    }
  });
});
