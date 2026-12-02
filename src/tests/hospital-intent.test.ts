import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  findMunicipality,
  hasHospitalIntent,
  hospitalAnswer,
} from "@/lib/hospital-intent";
import { estimateRoutes, geocodeMunicipality, straightLineKm } from "@/lib/routing";
import { hospitals } from "@/lib/hospitals";
import { municipalities } from "@/lib/municipalities";

describe("Intenção de hospital", () => {
  it("reconhece perguntas sobre hospital e distância", () => {
    for (const q of [
      "Qual o hospital mais próximo de mim?",
      "onde devo ir se for picado?",
      "quantos km até o hospital",
      "onde tem soro antiofídico perto?",
    ])
      expect(hasHospitalIntent(q), q).toBe(true);
  });
  it("ignora perguntas que não são sobre hospital", () => {
    for (const q of [
      "Como evitar escorpiões dentro de casa?",
      "Tem escorpião perto de casa",
      "Qual a capital da França?",
    ])
      expect(hasHospitalIntent(q), q).toBe(false);
  });
  it("encontra municípios sem acento e prefere o nome mais longo", () => {
    expect(findMunicipality("estou em quixada")).toBe("Quixadá");
    expect(findMunicipality("moro em Santa Quitéria")).toBe("Santa Quitéria");
    expect(findMunicipality("sem cidade aqui")).toBeUndefined();
  });
});

describe("Distância até o hospital", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
  });
  it("todos os municípios têm coordenadas na região", async () => {
    for (const city of municipalities) {
      const c = await geocodeMunicipality(city);
      expect(c.latitude).toBeLessThan(-3);
      expect(c.longitude).toBeLessThan(-38);
    }
  });
  it("calcula a linha reta de forma plausível", () => {
    const quixada = { latitude: -4.9708, longitude: -39.015 };
    const caninde = { latitude: -4.3589, longitude: -39.3119 };
    const km = straightLineKm(quixada, caninde);
    expect(km).toBeGreaterThan(60);
    expect(km).toBeLessThan(90);
  });
  it("estima rotas ordenadas quando o serviço de rotas cai", () => {
    const origin = { latitude: -4.9708, longitude: -39.015 };
    const located = hospitals.flatMap((h) =>
      h.coordinates ? [{ id: h.id, coordinates: h.coordinates }] : [],
    );
    const routes = estimateRoutes(origin, located);
    expect(routes[0].hospitalId).toBe("eudasio");
    expect(routes.every((r) => r.estimated)).toBe(true);
  });
  it("responde com hospitais mesmo sem o serviço de rotas", async () => {
    const reply = await hospitalAnswer("Qual o hospital mais próximo? Estou em Quixadá", []);
    expect(reply?.text).toContain("192");
    expect(reply?.text).toContain("Eudásio");
    expect(reply?.text).toContain("linha reta");
  });
  it("pede o município quando ele não foi informado", async () => {
    const reply = await hospitalAnswer("Qual o hospital mais próximo de mim?", []);
    expect(reply?.text).toContain("me diga em qual município");
  });
  it("usa o município dito na mensagem seguinte", async () => {
    const reply = await hospitalAnswer("Canindé", [
      { role: "user", text: "Qual o hospital mais próximo de mim?" },
      { role: "assistant", text: "Em qual município você está?" },
    ]);
    expect(reply?.text).toContain("Canindé");
  });
  it("não intercepta perguntas sem relação", async () => {
    expect(await hospitalAnswer("Como identificar uma cobra coral?", [])).toBeUndefined();
  });
});
