import { animals, firstAidSteps, faqs } from "./guidance";
import { sources } from "./sources";
import { isUnsafeInput, SCOPE_REFUSAL } from "./assistant-policy";
import type { AssistantReply } from "@/schemas/assistant";
export function answerFromGuide(question: string): AssistantReply {
  if (isUnsafeInput(question))
    return { mode: "guide", text: SCOPE_REFUSAL, sources: [] };
  const text = question
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  if (/soro|antiveneno/.test(text))
    return {
      mode: "guide",
      text:
        faqs[2].answer +
        " Após uma picada, procure o hospital e ligue 192 para orientação.",
      sources: [{ title: "Ministério da Saúde", url: sources.general }],
    };
  if (/picad|ferroad|mordid|acidente|vomit|torniquete|garrote/.test(text))
    return {
      mode: "guide",
      text:
        "Procure atendimento imediatamente. Não espere os sintomas. SAMU 192.\n\n" +
        firstAidSteps
          .map((step, i) => `${i + 1}. ${step.title}. ${step.text}`)
          .join("\n\n"),
      sources: [
        {
          title: "Primeiros socorros · Secretaria da Saúde",
          url: sources.firstAid,
        },
      ],
    };
  const animal = /escorpiao|escorpioes|tityus/.test(text)
    ? animals[1]
    : /aranha|loxosceles|phoneutria|latrodectus/.test(text)
      ? animals[2]
      : /cobra|serpente|cascavel|jararaca|coral|micrurus/.test(text)
        ? animals[0]
        : undefined;
  if (animal)
    return {
      mode: "guide",
      text: `Trecho do guia: ${animal.title}\n\n${animal.description}\n\n${animal.care}\n\nEste é o guia local, não uma análise personalizada de IA.`,
      sources: [
        { title: `Ministério da Saúde · ${animal.title}`, url: animal.source },
      ],
    };
  if (/prevenc|evitar|sapato|entulho|bota/.test(text))
    return {
      mode: "guide",
      text: "Examine roupas e calçados antes de usar. Use botas e luvas ao mexer em mato, lenha e entulho. Não coloque a mão em buracos. Mantenha o quintal limpo e o lixo fechado. Após uma picada, procure o hospital imediatamente.",
      sources: [
        { title: "Ministério da Saúde · prevenção", url: sources.escorpiao },
      ],
    };
  if (/^(ola|oi|bom dia|boa tarde|boa noite|obrigad)/.test(text))
    return {
      mode: "guide",
      text: "Olá! Posso consultar o guia de cobras, escorpiões, aranhas, primeiros socorros e prevenção. O assistente com IA está indisponível no momento.",
      sources: [],
    };
  return {
    mode: "guide",
    text: "O guia local não tem uma resposta específica para essa pergunta. O assistente com IA está indisponível no momento. Posso consultar orientações sobre cobras, aranhas, escorpiões, prevenção, primeiros socorros e o hospital mais próximo (diga seu município).",
    sources: [],
  };
}
