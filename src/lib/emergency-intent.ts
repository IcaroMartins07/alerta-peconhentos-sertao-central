import { sources } from "./sources";
import type { AssistantReply } from "@/schemas/assistant";

export type AnimalKind = "cobra" | "escorpiao" | "aranha" | "outro";

const normalize = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

// "fui picado", "meu filho foi mordido", "uma cobra me picou", "ferroada"...
const ACCIDENT =
  /\b(picad[oa]s?|mordid[oa]s?|ferroad[oa]s?|picou|picaram|mordeu|ferroou|ferrou|ferroada|picada)\b/;
// Perguntas de curiosidade ou prevenção ("como evitar picada", "sintomas de
// picada") não disparam o passo a passo de emergência.
const NOT_EMERGENCY = /\b(evit|preven|afast|espant|repel|sintoma|curios)/;

export function hasAccidentIntent(text: string): boolean {
  const t = normalize(text);
  return ACCIDENT.test(t) && !NOT_EMERGENCY.test(t);
}

export function animalKind(text: string): AnimalKind {
  const t = normalize(text);
  if (
    /cobra|serpente|jararaca|cascavel|coral|jiboia|sucuri|naja|surucucu/.test(t)
  )
    return "cobra";
  if (/escorpiao|escorpioes/.test(t)) return "escorpiao";
  if (/aranha|viuva|armadeira|caranguejeira|loxosceles|marrom/.test(t))
    return "aranha";
  return "outro";
}

const CALM =
  "Respire fundo. Manter a calma ajuda, e o mais importante agora é chegar ao hospital mais próximo o mais rápido possível.";

const SPECIFIC: Record<AnimalKind, string> = {
  cobra:
    "Mesmo sem dor ou sem marca visível, acidente com cobra precisa de avaliação médica. Alguns tipos de veneno demoram a dar sintomas.",
  escorpiao:
    "Escorpião costuma causar dor forte no local. Crianças, idosos e pessoas com doenças crônicas correm mais risco: vá ao hospital mesmo que a dor pareça suportável.",
  aranha:
    "Algumas picadas de aranha só aparecem horas depois, com dor, vermelhidão ou ferida. Se possível, leve uma foto do animal.",
  outro:
    "Não importa qual animal foi: se houve picada ou ferroada, vá ao hospital e informe o que aconteceu.",
};

const DO =
  "O que fazer agora:\n" +
  "1. Saia do local com calma, sem tentar pegar ou matar o animal, para não ser picado de novo.\n" +
  "2. Ligue para o SAMU 192 ou peça para alguém levar você ao hospital agora, sem esperar sintomas.\n" +
  "3. Fique em repouso e evite andar ou correr. Deixe a parte picada numa posição confortável.\n" +
  "4. Tire anéis, pulseiras, relógio e calçados da parte picada, antes que inche.\n" +
  "5. Se der, lave o local com água e sabão, sem atrasar a saída.\n" +
  "6. Anote a hora da picada. Se for seguro, tire uma foto do animal de longe e mostre à equipe de saúde.";

const DONT =
  "O que NÃO fazer:\n" +
  "• Não faça torniquete nem amarre a parte picada.\n" +
  "• Não corte, não esprema e não sugue o local. Sugar não tira o veneno e pode ferir quem socorre, principalmente se a boca tiver cortes ou machucados.\n" +
  "• Não use receitas caseiras (álcool, folhas, pó de café, querosene) nem dê bebida alcoólica.";

const NOTICE =
  "Estas são orientações gerais e não substituem o atendimento médico.";

export function emergencyChecklist(kind: AnimalKind): string {
  return `${CALM}\n\n${SPECIFIC[kind]}\n\n${DO}\n\n${DONT}\n\n${NOTICE}`;
}

export function emergencyReply(
  message: string,
  hospitalBlock?: string,
): AssistantReply {
  const checklist = emergencyChecklist(animalKind(message));
  return {
    mode: "guide",
    text: hospitalBlock ? `${checklist}\n\n${hospitalBlock}` : checklist,
    sources: [
      {
        title: "Primeiros socorros · Secretaria da Saúde",
        url: sources.firstAid,
      },
      { title: "Ministério da Saúde · animais peçonhentos", url: sources.general },
    ],
  };
}
