import { hospitals } from "./hospitals";
import { municipalities } from "./municipalities";
import { calculateRoutes, geocodeMunicipality } from "./routing";
import { sources } from "./sources";
import type { AssistantReply } from "@/schemas/assistant";
import type { Hospital } from "@/types";

interface HistoryItem {
  role: "user" | "assistant";
  text: string;
}

export function normalizeText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

const HOSPITAL_INTENT =
  /hospital|pronto.?socorro|\bupa\b|unidade de saude|posto de saude|onde (eu )?(devo |posso |vou |tenho que )?(ir|levar|procurar|tomar)|(soro|antiveneno).{0,40}(onde|tem|perto|proxim|distancia)|(onde|perto|proxim|distancia).{0,40}(soro|antiveneno)|quantos? km|distancia ate|quanto tempo ate/;

export function hasHospitalIntent(text: string): boolean {
  return HOSPITAL_INTENT.test(normalizeText(text));
}

export function findMunicipality(text: string): string | undefined {
  const normalized = normalizeText(text);
  return [...municipalities]
    .sort((a, b) => b.length - a.length)
    .find((name) =>
      new RegExp(`(^|[^a-z])${normalizeText(name)}([^a-z]|$)`).test(normalized),
    );
}

const URGENT =
  "Em caso de picada, ligue SAMU 192 e vá ao hospital sem esperar sintomas.";

function line(hospital: Hospital, km?: number, minutes?: number, estimated = false): string {
  const trip =
    km === undefined
      ? ""
      : ` — ${estimated ? "cerca de " : ""}${km.toLocaleString("pt-BR")} km, ~${minutes} min de carro`;
  const phone = hospital.phone ? ` · Tel. ${hospital.phone}` : "";
  return `• ${hospital.name} (${hospital.city})${trip}${phone}`;
}

/**
 * Responde perguntas sobre hospital mais próximo e distância sem usar a IA:
 * é determinístico, instantâneo e não gasta a cota gratuita do Gemini.
 */
export async function hospitalAnswer(
  message: string,
  history: HistoryItem[],
): Promise<AssistantReply | undefined> {
  const recentUser = history.filter((item) => item.role === "user").slice(-4);
  const asked =
    hasHospitalIntent(message) ||
    (!!findMunicipality(message) &&
      message.trim().split(/\s+/).length <= 5 &&
      recentUser.some((item) => hasHospitalIntent(item.text)));
  if (!asked) return undefined;
  const city =
    findMunicipality(message) ??
    [...recentUser].reverse().map((item) => findMunicipality(item.text)).find(Boolean);
  const reference = [{ title: "Hospitais de referência · Ministério da Saúde", url: sources.hospitals }];
  if (!city)
    return {
      mode: "guide",
      text:
        `${URGENT}\n\nPara calcular o hospital mais próximo, me diga em qual município você está. ` +
        `Atendo: ${municipalities.join(", ")}.\n\n` +
        "Você também pode usar a página Unidades de saúde e tocar em “Usar minha localização”.",
      sources: reference,
    };
  const here = hospitals.filter((h) => h.city === city);
  try {
    const origin = await geocodeMunicipality(city);
    const routes = (await calculateRoutes(origin)).slice(0, 3);
    const lines = routes.flatMap((route) => {
      const hospital = hospitals.find((h) => h.id === route.hospitalId);
      return hospital
        ? [line(hospital, route.distanceKm, route.durationMinutes, route.estimated)]
        : [];
    });
    if (!lines.length) throw new Error("sem rotas");
    const estimated = routes.some((route) => route.estimated);
    return {
      mode: "guide",
      text:
        `${URGENT}\n\nHospitais de referência mais próximos da sede de ${city}:\n${lines.join("\n")}\n\n` +
        (estimated
          ? "Distância estimada em linha reta, pois o serviço de rotas está indisponível. "
          : "Distância por estrada a partir da sede do município. ") +
        "Se estiver em outro ponto da cidade ou na zona rural, o trajeto muda. " +
        "Ligue antes se puder, para confirmar a disponibilidade do soro; o cadastro não mostra estoque em tempo real.",
      sources: reference,
    };
  } catch {
    return {
      mode: "guide",
      text:
        `${URGENT}\n\nNão consegui calcular a distância agora.` +
        (here.length
          ? ` Em ${city} há:\n${here.map((h) => line(h)).join("\n")}`
          : " Veja a página Unidades de saúde.") +
        "\n\nLigue 192 para orientação.",
      sources: reference,
    };
  }
}
