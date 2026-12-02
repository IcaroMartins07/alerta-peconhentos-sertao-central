import type { Coordinates } from "@/types";
import type { municipalities } from "./municipalities";
// Coordenadas aproximadas das sedes municipais (Wikipédia/OpenStreetMap).
// Estáticas de propósito: calcular rotas não pode depender de geocodificação
// externa, que limita o uso e falha justamente em emergências.
export const municipalityCoordinates: Record<
  (typeof municipalities)[number],
  Coordinates
> = {
  "Banabuiú": { latitude: -5.31, longitude: -38.9208 },
  "Boa Viagem": { latitude: -5.1272, longitude: -39.7439 },
  "Canindé": { latitude: -4.3589, longitude: -39.3119 },
  "Caridade": { latitude: -4.2319, longitude: -39.1928 },
  "Choró": { latitude: -4.8428, longitude: -39.1408 },
  "Deputado Irapuan Pinheiro": { latitude: -5.9169, longitude: -39.2678 },
  "General Sampaio": { latitude: -4.0522, longitude: -39.4492 },
  "Ibaretama": { latitude: -4.8039, longitude: -38.7528 },
  "Ibicuitinga": { latitude: -4.9739, longitude: -38.6389 },
  "Itatira": { latitude: -4.5289, longitude: -39.6222 },
  "Madalena": { latitude: -4.8569, longitude: -39.5769 },
  "Milhã": { latitude: -5.675, longitude: -39.1939 },
  "Mombaça": { latitude: -5.7428, longitude: -39.6278 },
  "Paramoti": { latitude: -4.0969, longitude: -39.2389 },
  "Pedra Branca": { latitude: -5.454, longitude: -39.717 },
  "Piquet Carneiro": { latitude: -5.8039, longitude: -39.4178 },
  "Quixadá": { latitude: -4.9708, longitude: -39.015 },
  "Quixeramobim": { latitude: -5.1989, longitude: -39.2928 },
  "Santa Quitéria": { latitude: -4.3319, longitude: -40.1569 },
  "Senador Pompeu": { latitude: -5.5878, longitude: -39.3719 },
  "Solonópole": { latitude: -5.7328, longitude: -39.0078 },
};
