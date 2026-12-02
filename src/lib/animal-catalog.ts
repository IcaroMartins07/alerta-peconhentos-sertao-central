import type {
  CatalogAnimal,
  CatalogGroup,
  CatalogSource,
} from "@/types/catalog";
export const CATALOG_REVIEW_DATE = "14/10/2026";
export const catalogGroups: { id: CatalogGroup; label: string }[] = [
  { id: "cobra", label: "Serpentes" },
  { id: "escorpiao", label: "Escorpiões" },
  { id: "aranha", label: "Aranhas" },
  { id: "abelha", label: "Abelhas" },
  { id: "vespa", label: "Vespas" },
  { id: "formiga", label: "Formigas" },
  { id: "lagarta", label: "Lagartas" },
  { id: "lacraia", label: "Lacraias" },
];
export const catalogSources = {
  health: {
    title: "Ministério da Saúde · animais peçonhentos",
    url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos",
  },
  quixada: {
    title: "SEMA Ceará · Plano de manejo dos Monólitos de Quixadá (2025)",
    url: "https://www.sema.ce.gov.br/wp-content/uploads/sites/36/2025/02/Plano-de-Manejo-MONA-Monolitos-Quixada_versao-Final.pdf",
  },
  snakes: {
    title: "Sesa Ceará · Boletim de serpentes (2022)",
    url: "https://www.ce.gov.br/saude/wp-content/uploads/sites/64/2018/06/Boletim_Serpentes_05072022.pdf",
  },
  scorpions: {
    title: "Braga e colaboradores · escorpiões do Ceará (2022)",
    url: "https://doi.org/10.15381/rpb.v29i1.21205",
  },
  scorpionGuide: {
    title: "Sesa Ceará · guia de identificação dos escorpiões (2022)",
    url: "https://www.ce.gov.br/saude/wp-content/uploads/sites/64/2026/01/Guia_escorpioes_100522.pdf",
  },
  scorpionErrata: {
    title: "Correção da figura do estudo (2022)",
    url: "https://doi.org/10.15381/rpb.v29i3.23800",
  },
  bothriurus: {
    title: "Estudo de Bothriurus · registros em Quixadá (2025)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12635637/",
  },
  spiders: {
    title: "Sesa Ceará · vigilância de acidentes por aranhas (2024)",
    url: "https://www.ce.gov.br/saude/wp-content/uploads/sites/64/2018/06/Boletim_Epidemiologico_A4_Editavel_2024-aranha11-6-oficial.pptx.pdf",
  },
  prevention: {
    title: "Sesa Ceará · prevenção de acidentes com animais peçonhentos",
    url: "https://www.saude.ce.gov.br/wp-content/uploads/sites/9/2020/12/Guia_de_Prevencao_Animais_Peconhentos_RevisdoMara.pdf",
  },
  rural: {
    title: "Sesa Ceará · orientação e prevenção no interior",
    url: "https://www.ce.gov.br/saude/2017/05/29/samu-qualifica-atendimento-a-acidentes-com-animais-peconhentos/",
  },
  book: {
    title: "Ministério da Saúde · Guia de animais peçonhentos do Brasil (2024)",
    url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/publicacoes/guia-animais-peconhentos-do-brasil.pdf",
  },
} satisfies Record<string, CatalogSource>;
const c = catalogSources;
const scorpionPrevention =
  "Examine calçados e roupas, vede frestas e evite acúmulo de entulho. Não toque nem capture o animal.";
export const animalCatalog: CatalogAnimal[] = [
  {
    id: "jararaca-da-seca",
    name: "Jararaca-da-seca",
    scientific: "Bothrops erythromelas",
    group: "cobra",
    scope: "regional",
    occurrence: "Caatinga; provável ocorrência no plano de manejo de Quixadá.",
    description:
      "Jararaca característica da Caatinga. O nome popular também pode variar entre comunidades; a aparência não confirma a espécie.",
    prevention:
      "Use botas em atividades rurais. Não coloque a mão em buracos ou sob pedras e lenha.",
    medicalImportance: true,
    sources: [c.quixada, c.snakes, c.health],
  },
  {
    id: "cascavel",
    name: "Cascavel",
    scientific: "Crotalus durissus",
    group: "cobra",
    scope: "ceara",
    occurrence:
      "Espécie listada no boletim de serpentes do Ceará; distribuição municipal não confirmada neste catálogo.",
    description:
      "Serpente peçonhenta conhecida pelo guizo na ponta da cauda. Não se aproxime para verificar essa característica.",
    prevention:
      "Observe o chão à distância durante trilhas e trabalho no campo. Use botas ou perneiras.",
    medicalImportance: true,
    sources: [c.snakes, c.health],
  },
  {
    id: "coral-verdadeira",
    name: "Coral-verdadeira",
    scientific: "Micrurus ibiboboca",
    group: "cobra",
    scope: "regional",
    occurrence: "Caatinga; provável ocorrência no plano de manejo de Quixadá.",
    description:
      "Coral peçonhenta. Padrões de anéis e cores se parecem com os de outras serpentes e não são uma identificação segura.",
    prevention:
      "Não manipule serpentes com anéis coloridos. Evite mexer em folhas, troncos e entulho sem proteção.",
    medicalImportance: true,
    sources: [c.quixada, c.snakes, c.health],
  },
  {
    id: "escorpiao-do-nordeste",
    name: "Escorpião-amarelo-do-nordeste",
    scientific: "Tityus stigmurus",
    group: "escorpiao",
    scope: "ceara",
    occurrence: "Registrado no Ceará; de relevância médica no Nordeste.",
    description:
      "Escorpião de importância médica, encontrado também em ambientes próximos a residências.",
    prevention: scorpionPrevention,
    medicalImportance: true,
    sources: [c.scorpionGuide, c.scorpions, c.health],
  },
  {
    id: "escorpiao-amarelo",
    name: "Escorpião-amarelo",
    scientific: "Tityus serrulatus",
    group: "escorpiao",
    scope: "ceara",
    occurrence:
      "Registrado em estudo da fauna do Ceará. Registro estadual não confirma presença em cada município.",
    description:
      "Espécie de importância médica. O estudo regional possui uma correção de imagem, também indicada nas fontes.",
    prevention: scorpionPrevention,
    medicalImportance: true,
    sources: [c.scorpionGuide, c.scorpions, c.scorpionErrata, c.health],
  },
  ...(
    [
      ["tityus-martinpaechi", "Tityus martinpaechi", "Tityus martinpaechi"],
      ["tityus-confluens", "Tityus confluens", "Tityus confluens"],
      ["tityus-maranhensis", "Tityus maranhensis", "Tityus maranhensis"],
      ["jaguajir-agamemnon", "Escorpião Jaguajir", "Jaguajir agamemnon"],
      ["jaguajir-rochae", "Escorpião Jaguajir rochae", "Jaguajir rochae"],
      ["physoctonus-debilis", "Escorpião Physoctonus", "Physoctonus debilis"],
      ["ananteris-franckei", "Escorpião Ananteris", "Ananteris franckei"],
      ["bothriurus-asper", "Escorpião Bothriurus asper", "Bothriurus asper"],
      [
        "hadrurochactas-brejo",
        "Escorpião Hadrurochactas",
        "Hadrurochactas brejo",
      ],
    ] as const
  ).map(([id, name, scientific]): CatalogAnimal => ({
    id,
    name,
    scientific,
    group: "escorpiao",
    scope: "ceara",
    occurrence:
      "Registrado em estudo da fauna do Ceará. A ocorrência no Sertão Central não foi confirmada individualmente nesta ficha.",
    description:
      "Espécie de escorpião registrada no Ceará. A identificação exige avaliação especializada; não use a cor ou o tamanho para decidir se precisa de atendimento.",
    prevention: scorpionPrevention,
    medicalImportance:
      scientific.startsWith("Tityus") || scientific.startsWith("Jaguajir"),
    sources: [c.scorpionGuide, c.scorpions, c.health],
  })),
  {
    id: "bothriurus-rochai",
    name: "Escorpião Bothriurus rochai",
    scientific: "Bothriurus rochai",
    group: "escorpiao",
    scope: "regional",
    occurrence: "Exemplares coletados em Quixadá em estudo publicado em 2025.",
    description:
      "Escorpião com registro científico em Quixadá. Pertence a um grupo diferente de Tityus; isso não dispensa atendimento após uma picada.",
    prevention: scorpionPrevention,
    medicalImportance: false,
    sources: [c.bothriurus, c.scorpions, c.health],
  },
  {
    id: "armadeira",
    name: "Aranha-armadeira",
    scientific: "Phoneutria spp.",
    group: "aranha",
    scope: "ceara",
    occurrence:
      "Gênero incluído pela Sesa entre as aranhas de importância médica do Ceará.",
    description:
      "Grupo de aranhas de importância médica. A postura com pernas levantadas não deve ser provocada para identificar o animal.",
    prevention:
      "Use luvas ao mexer em materiais acumulados. Verifique calçados, roupas e objetos antes de manusear.",
    medicalImportance: true,
    sources: [c.spiders, c.health],
  },
  {
    id: "aranha-marrom",
    name: "Aranha-marrom",
    scientific: "Loxosceles spp.",
    group: "aranha",
    scope: "ceara",
    occurrence:
      "Gênero incluído pela Sesa entre as aranhas de importância médica do Ceará.",
    description:
      "Grupo que pode se abrigar em locais pouco movimentados. Uma picada pode passar despercebida; não espere sintomas para buscar ajuda.",
    prevention:
      "Examine roupas e calçados e limpe atrás dos móveis com proteção. Não toque na aranha para observar detalhes.",
    medicalImportance: true,
    sources: [c.spiders, c.health],
  },
  {
    id: "viuva-negra",
    name: "Viúvas do gênero Latrodectus",
    scientific: "Latrodectus spp.",
    group: "aranha",
    scope: "ceara",
    occurrence:
      "Gênero incluído pela Sesa entre as aranhas de importância médica do Ceará.",
    description:
      "Aranhas peçonhentas do grupo das viúvas. Cor e manchas variam; a ficha não confirma uma espécie a partir da aparência.",
    prevention:
      "Observe frestas e vegetação antes do trabalho. Não coloque mãos em locais escondidos.",
    medicalImportance: true,
    sources: [c.spiders, c.health],
  },
  {
    id: "abelha",
    name: "Abelha com ferrão",
    scientific: "Apis mellifera",
    group: "abelha",
    scope: "regional",
    occurrence:
      "Acidentes com abelhas são abordados pela Sesa para o interior, incluindo Quixeramobim; não é um mapa por espécie.",
    description:
      "Abelhas podem ferroar ao defender a colônia. Muitas ferroadas ou uma reação alérgica exigem ajuda urgente.",
    prevention:
      "Não mexa em colmeias. Peça remoção a profissionais capacitados e mantenha distância de enxames.",
    medicalImportance: true,
    sources: [c.rural, c.health, c.book],
  },
  {
    id: "vespas",
    name: "Vespas e marimbondos",
    scientific: "Vespidae · espécies com ferrão",
    group: "vespa",
    scope: "ceara",
    occurrence:
      "Grupo incluído nos guias de prevenção; espécies locais não individualizadas nesta ficha.",
    description:
      "Insetos que podem inocular peçonha pelo ferrão. A ficha reúne o grupo, sem atribuir uma espécie ao vespeiro.",
    prevention:
      "Não derrube nem queime ninhos. Afaste pessoas da área e procure orientação para remoção profissional.",
    medicalImportance: false,
    sources: [c.book, c.health],
  },
  {
    id: "formigas",
    name: "Formigas com ferrão",
    scientific: "Formicidae · espécies com ferrão",
    group: "formiga",
    scope: "ceara",
    occurrence:
      "Grupo abordado no guia de prevenção da Sesa; nem toda formiga tem ferrão.",
    description:
      "Algumas formigas inoculam peçonha pelo ferrão. O catálogo trata dessas espécies e não de todas as formigas.",
    prevention:
      "Use calçados no quintal e no campo. Não mexa em formigueiros nem deixe crianças brincarem sobre eles.",
    medicalImportance: false,
    sources: [c.prevention, c.book],
  },
  {
    id: "lagartas",
    name: "Lagartas-de-fogo e taturanas",
    scientific: "Lepidoptera · larvas com estruturas urticantes",
    group: "lagarta",
    scope: "regional",
    occurrence:
      "Grupo abordado pela Sesa na prevenção de acidentes no interior. Não confirma espécies de Lonomia na região.",
    description:
      "Certas lagartas inoculam toxinas ao contato com estruturas urticantes. Não toque para testar se os pelos ou espinhos causam reação.",
    prevention:
      "Observe folhas e troncos antes de apoiar a mão. Use proteção ao trabalhar com plantas e lenha.",
    medicalImportance: false,
    sources: [c.rural, c.book],
  },
  {
    id: "lacraias",
    name: "Lacraias e centopeias",
    scientific: "Chilopoda",
    group: "lacraia",
    scope: "ceara",
    occurrence:
      "Grupo descrito pelo Ministério da Saúde. Sem levantamento municipal completo no Sertão Central.",
    description:
      "Inoculam peçonha por estruturas próximas à cabeça. Não são insetos e podem se esconder em frestas e sob materiais.",
    prevention:
      "Não manuseie com a mão. Use proteção para limpar entulho, pedras e locais com pouca visibilidade.",
    medicalImportance: false,
    sources: [c.book, c.health],
  },
];
const additionalStateSnakes: CatalogAnimal[] = (
  [
    ["bothrops-leucurus", "Jararaca (Bothrops leucurus)", "Bothrops leucurus"],
    ["bothrops-lutzi", "Jararaca (Bothrops lutzi)", "Bothrops lutzi"],
    ["bothrops-atrox", "Jararaca (Bothrops atrox)", "Bothrops atrox"],
    [
      "micrurus-lemniscatus",
      "Coral (Micrurus lemniscatus)",
      "Micrurus lemniscatus",
    ],
    ["surucucu", "Surucucu-pico-de-jaca", "Lachesis muta"],
  ] as const
).map(([id, name, scientific]): CatalogAnimal => ({
  id,
  name,
  scientific,
  group: "cobra",
  scope: "ceara",
  occurrence:
    "Listada no boletim de diversidade de serpentes do Ceará (2022). Essa referência estadual não confirma ocorrência nem frequência no Sertão Central.",
  description:
    "Serpente peçonhenta citada na lista estadual. A presença no local do encontro precisa de confirmação especializada; nomes populares podem variar.",
  prevention:
    "Mantenha distância e não manipule. Use proteção em atividades rurais e não coloque as mãos em locais sem visibilidade.",
  medicalImportance: true,
  sources: [c.snakes, c.health],
}));
animalCatalog.push(...additionalStateSnakes);
export function filterCatalog(
  group: CatalogGroup | "all",
  query: string,
  scope: "all" | "regional" = "all",
): CatalogAnimal[] {
  const normalize = (value: string): string =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const term = normalize(query.trim());
  return animalCatalog.filter(
    (animal) =>
      (group === "all" || animal.group === group) &&
      (scope === "all" || animal.scope === scope) &&
      normalize(
        `${animal.name} ${animal.scientific} ${animal.occurrence}`,
      ).includes(term),
  );
}
