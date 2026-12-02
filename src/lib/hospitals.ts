import type { Hospital, Coordinates } from "@/types";
const common = [
  "Crotálico",
  "Laquético",
  "Escorpiônico",
  "Fonêutrico",
  "Lonômico",
  "Loxoscélico",
];
// Cadastro MS/SESA publicado em 2026. Não representa estoque em tempo real.
// Coordenadas verificadas na geolocalização pública do CNES/DATASUS.
export const hospitals: Hospital[] = [
  {
    id: "caninde",
    name: "Hospital São Francisco de Canindé",
    city: "Canindé",
    address: "Rua Simão Barbosa Cordeiro, 1397 · São Mateus",
    phone: "(85) 3343-2110",
    cnes: "2527413",
    cnesUnitId: "2302802527413",
    antivenoms: ["Botrópico", "Elapídico", ...common],
    coordinates: { latitude: -4.36205, longitude: -39.3138 },
  },
  {
    id: "eudasio",
    name: "Hospital Municipal Dr. Eudásio Barroso",
    city: "Quixadá",
    address:
      "Travessa Dr. Eusébio Nery Alves de Sousa, 2324 · Centro (em frente à praça)",
    phone: "(88) 99721-2257",
    cnes: "2328402",
    cnesUnitId: "2311302328402",
    contactSource:
      "https://cnes2.datasus.gov.br/Mod_Conjunto.asp?VCo_Unidade=2311302328402",
    antivenoms: ["Botrópico", "Elapídico", ...common],
    coordinates: { latitude: -4.96752, longitude: -39.0221 },
  },
  {
    id: "jesus-maria-jose",
    name: "Hospital e Maternidade Jesus Maria José",
    city: "Quixadá",
    address: "Av. Francisco Pinheiro de Almeida, 2268 · Planalto Universitário",
    phone: "(88) 3412-0681",
    cnes: "2328399",
    cnesUnitId: "2311302328399",
    antivenoms: common,
    coordinates: { latitude: -4.96699, longitude: -39.02457 },
  },
  {
    id: "hrsc",
    name: "Hospital Regional Sertão Central",
    city: "Quixeramobim",
    address: "Rodovia CE-060, km 198 · Estrada do Algodão",
    phone: "(88) 3406-1300",
    cnes: "7061021",
    cnesUnitId: "2311407061021",
    antivenoms: common,
    coordinates: { latitude: -5.1829, longitude: -39.2617 },
  },
  {
    id: "pontes-neto",
    name: "Hospital Regional Doutor Pontes Neto Filho",
    city: "Quixeramobim",
    address: "Rua Alto do Boqueirão, s/n · Centro",
    phone: "(88) 3441-1353",
    cnes: "2328380",
    cnesUnitId: "2311402328380",
    antivenoms: common,
    coordinates: { latitude: -5.19549, longitude: -39.31182 },
  },
  {
    id: "pedra-branca",
    name: "Hospital Municipal São Sebastião",
    city: "Pedra Branca",
    address: "Rua Furtunato Silva · Bom Princípio",
    phone: "(88) 3515-1026",
    cnes: "2723255",
    cnesUnitId: "2310502723255",
    antivenoms: common,
    coordinates: { latitude: -5.454, longitude: -39.717 },
  },
  {
    id: "sao-bernardo",
    name: "Hospital Municipal São Bernardo",
    city: "Deputado Irapuan Pinheiro",
    address: "Rua José Josué Costa, s/n",
    phone: "(88) 3569-1140",
    cnes: "2328437",
    cnesUnitId: "2304262328437",
    antivenoms: common,
    coordinates: { latitude: -5.917, longitude: -39.268 },
  },
  {
    id: "milha",
    name: "Hospital Municipal João Leopoldo Pinheiro Landim",
    city: "Milhã",
    address: "Rua José Joaquim Nemesio, s/n · Centro",
    phone: "(88) 3529-1313",
    cnes: "2328100",
    cnesUnitId: "2308352328100",
    antivenoms: common,
    coordinates: { latitude: -5.675, longitude: -39.194 },
  },
  {
    id: "mombaca",
    name: "Hospital e Maternidade Antonina Aderaldo Castelo",
    city: "Mombaça",
    address: "Rua Coronel José Aderaldo, 515 · Centro",
    phone: null,
    cnes: "2333880",
    cnesUnitId: "2308502333880",
    antivenoms: common,
    coordinates: { latitude: -5.74736, longitude: -39.63171 },
  },
  {
    id: "piquet-carneiro",
    name: "Hospital Municipal de Piquet Carneiro",
    city: "Piquet Carneiro",
    address: "Rua Rancho Verde, s/n",
    phone: "(88) 3516-1192",
    cnes: "2561409",
    cnesUnitId: "2310902561409",
    antivenoms: common,
    coordinates: { latitude: -5.80125, longitude: -39.41523 },
  },
  {
    id: "senador-pompeu",
    name: "Hospital e Maternidade Santa Isabel",
    city: "Senador Pompeu",
    address: "Av. Joaquim Ferreira de Magalhães, 997 · Centro",
    phone: "(88) 99741-1404",
    cnes: "2611481",
    cnesUnitId: "2312702611481",
    antivenoms: common,
    coordinates: { latitude: -5.58873, longitude: -39.3713 },
  },
  {
    id: "solonopole",
    name: "Hospital e Maternidade Maria Suelly Nogueira Pinheiro",
    city: "Solonópole",
    address: "Rua Deputado Alfredo Barreira Filho, 128 · Centro",
    phone: "(88) 3518-1133",
    cnes: "2328119",
    cnesUnitId: "2313002328119",
    antivenoms: common,
    coordinates: { latitude: -5.73346, longitude: -39.00985 },
  },
];
export function directionsUrl(
  hospital: Hospital,
  origin?: Coordinates | string,
): string {
  const params = new URLSearchParams({
    api: "1",
    destination: hospital.coordinates
      ? `${hospital.coordinates.latitude},${hospital.coordinates.longitude}`
      : `${hospital.name}, ${hospital.address}, ${hospital.city}, Ceará`,
    travelmode: "driving",
  });
  if (origin)
    params.set(
      "origin",
      typeof origin === "string"
        ? `${origin}, Ceará, Brasil`
        : `${origin.latitude},${origin.longitude}`,
    );
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
export function phoneUrl(phone: string): string {
  return `tel:+55${phone.replace(/\D/g, "")}`;
}
