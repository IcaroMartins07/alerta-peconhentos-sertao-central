import { animalCatalog } from "../animal-catalog";
import { animals, faqs, firstAidSteps } from "../guidance";
import { isTrustedSource } from "../assistant-policy";
import { sources } from "../sources";
import { emergencyChecklist } from "../emergency-intent";
import type { SourceReference } from "@/schemas/assistant";

export interface KnowledgeEntry {
  id: string;
  content: string;
  sources: SourceReference[];
}

const normalize = (text: string): string =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const catalogEntry = (animal: (typeof animalCatalog)[number]): KnowledgeEntry => ({
  id: `catalogo-${animal.id}`,
  content: JSON.stringify({
    nome: animal.name,
    nomeCientifico: animal.scientific,
    grupo: animal.group,
    ocorrencia: animal.occurrence,
    descricao: animal.description,
    prevencao: animal.prevention,
  }),
  sources: animal.sources.filter((source) => isTrustedSource(source.url)),
});

export function knowledgeForChat(question: string): KnowledgeEntry[] {
  const query = normalize(question)
    .replace(/\bescorpioes\b/g, "escorpiao")
    .replace(/\bserpentes?\b/g, "cobra")
    .replace(/\b(?:aranhas|abelhas|vespas|formigas|lagartas|lacraias|cobras)\b/g, (word) => word.slice(0, -1));
  const words = query.split(/[^a-z0-9]+/).filter((word) => word.length >= 4);
  const selected = animalCatalog
    .map((animal) => ({
      animal,
      score: words.filter((word) => normalize(`${animal.name} ${animal.scientific} ${animal.group}`).includes(word)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map(({ animal }) => catalogEntry(animal));
  return [
    {
      id: "primeiros-cuidados",
      content: JSON.stringify(firstAidSteps.map(({ title, text }) => ({ title, text }))),
      sources: [{ title: "Secretaria da Saúde · primeiros cuidados", url: sources.firstAid }],
    },
    {
      id: "passo-a-passo-emergencia",
      content: emergencyChecklist("outro"),
      sources: [{ title: "Secretaria da Saúde · primeiros cuidados", url: sources.firstAid }],
    },
    {
      id: "duvidas-do-guia",
      content: JSON.stringify(faqs),
      sources: [{ title: "Ministério da Saúde · animais peçonhentos", url: sources.general }],
    },
    ...animals.map((animal) => ({
      id: `grupo-${animal.id}`,
      content: JSON.stringify(animal),
      sources: [{ title: `Ministério da Saúde · ${animal.title}`, url: animal.source }],
    })),
    ...selected,
  ];
}

export function referencesFromKnowledge(ids: string[], entries: KnowledgeEntry[]): SourceReference[] {
  const allowed = new Map(entries.map((entry) => [entry.id, entry]));
  // Reject the complete citation set if the model invents even one identifier.
  if (ids.some((id) => !allowed.has(id))) return [];
  const references = ids.flatMap((id) => allowed.get(id)?.sources ?? []);
  return references.filter((source, index) => references.findIndex((other) => other.url === source.url) === index).slice(0, 8);
}
