import type { AnimalInfo } from "@/types";
import { sources } from "./sources";
export const firstAidSteps = [
  {
    title: "Afaste-se do animal",
    text: "Mantenha distância para evitar outra picada. Não tente pegar ou matar o animal.",
    icon: "walk",
  },
  {
    title: "Lave com água e sabão",
    text: "Se for possível, lave o local com cuidado. Não atrase a ida ao hospital para fazer isso.",
    icon: "wash",
  },
  {
    title: "Não faça torniquete",
    text: "Não amarre, corte, esprema ou sugue o local. Não passe receitas caseiras.",
    icon: "ban",
  },
  {
    title: "Vá ao hospital agora",
    text: "Peça ajuda para o transporte. Não espere aparecerem sintomas. Ligue SAMU 192.",
    icon: "ambulance",
  },
] as const;
export const animals: AnimalInfo[] = [
  {
    id: "cobra",
    title: "Cobras",
    scientific: "Serpentes",
    description:
      "Jararacas, cascavéis e corais estão entre os grupos que causam acidentes no Brasil. A aparência sozinha não confirma a espécie.",
    clues: [
      "Cascavéis podem ter um chocalho na ponta da cauda.",
      "Algumas corais têm anéis coloridos. A cor não permite decidir o risco.",
      "Não se aproxime para olhar a cabeça, os dentes ou a cauda.",
    ],
    care: "Evite esforço e procure atendimento imediatamente, mesmo sem dor. Se já tiver uma foto tirada de longe, mostre à equipe de saúde.",
    source: sources.cobra,
  },
  {
    id: "escorpiao",
    title: "Escorpiões",
    scientific: "Tityus e outros gêneros",
    description:
      "O escorpião-amarelo-do-nordeste (Tityus stigmurus) é comum no Nordeste. Escorpiões podem se esconder em entulho, frestas e calçados.",
    clues: [
      "Possuem pinças na frente e uma cauda com ferrão.",
      "A coloração varia; não use apenas a cor para reconhecer a espécie.",
      "Crianças têm maior risco de complicações. Procure ajuda imediatamente.",
    ],
    care: "Após a ferroada, vá ao hospital. Dor, vômitos, suor intenso ou dificuldade para respirar exigem ajuda urgente. Ligue 192.",
    source: sources.escorpiao,
  },
  {
    id: "aranha",
    title: "Aranhas",
    scientific: "Loxosceles, Phoneutria e Latrodectus",
    description:
      "Aranha-marrom, armadeira e viúva-negra são grupos de importância médica no Brasil. Podem se abrigar em objetos guardados, roupas e sapatos.",
    clues: [
      "Têm oito pernas. Isso não identifica o tipo de aranha.",
      "A aranha-marrom costuma se esconder em locais pouco movimentados.",
      "Não toque no animal nem tente provocá-lo para comparar comportamentos.",
    ],
    care: "Procure o hospital após a picada. Uma picada pode causar alterações que aparecem mais tarde. Não espere a pele mudar.",
    source: sources.aranha,
  },
];
export const faqs = [
  {
    question: "Fui picado, mas ainda não sinto nada. Preciso ir?",
    answer:
      "Sim. Vá ao hospital imediatamente. A ausência de dor ou de outros sinais não permite avaliar o risco em casa.",
  },
  {
    question: "Preciso levar o animal para o hospital?",
    answer:
      "Não tente capturar o animal. Se puder fotografar de longe, sem se aproximar e sem atrasar o atendimento, a foto pode ajudar a equipe.",
  },
  {
    question: "Todo acidente precisa de soro?",
    answer:
      "A equipe de saúde decide se é necessário usar soro e qual usar. O SUS oferece antivenenos gratuitamente quando indicados.",
  },
  {
    question: "Estou na zona rural ou visitando Canindé. Como peço ajuda?",
    answer:
      "Ligue 192 e informe o município, a comunidade ou estrada e um ponto de referência. Diga o horário da picada e o que aconteceu. Siga as orientações do SAMU.",
  },
  {
    question: "Posso colocar café, álcool, folhas ou alguma pomada?",
    answer:
      "Não aplique receitas caseiras. Não corte, sugue, queime, esprema nem amarre o local. Lave com água e sabão, se possível, e procure atendimento.",
  },
];
