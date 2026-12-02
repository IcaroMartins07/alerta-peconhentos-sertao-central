# Arquitetura e tecnologias

**Alerta Peçonhentos Sertão Central** · Projeto Ceará Científico

Este documento descreve a implementação existente e suas limitações. Para executar o projeto, consulte [Instalação](instalacao.md).

## 1. Visão Geral da Arquitetura

O projeto é um web app em português do Brasil para orientar sobre acidentes com animais peçonhentos e ajudar a encontrar atendimento no Sertão Central do Ceará. A interface, as APIs e os arquivos públicos pertencem à mesma aplicação Next.js.

O recorte cadastrado reúne 21 municípios, 12 unidades de referência e 28 fichas de espécies ou grupos. Esses dados são mantidos no código, com fontes públicas. O catálogo não constitui um inventário completo da fauna dos municípios, e a lista de unidades não informa estoque de soro em tempo real.

### 1.1 Componentes Principais

| Componente | Responsabilidade | Local principal |
| --- | --- | --- |
| Páginas | Compor as telas e seus componentes específicos | `src/app/` |
| Estrutura compartilhada | Cabeçalho, SAMU, navegação, rodapé, tema e providers | `src/components/AppShell/`, `src/components/Providers.tsx` |
| Busca de atendimento | Selecionar município ou localização e exibir unidades e trajetos | `src/components/HospitalFinder/`, `src/hooks/useHospitalSearch.ts` |
| Catálogo | Busca, filtros, fotos, créditos e ficha educativa | `src/app/animais/`, `src/lib/animal-catalog.ts` |
| Assistente | Conversa, fila, câmera, anexos e resultados | `src/components/Assistant/`, `src/hooks/useSingleAssistantTab.ts` |
| APIs internas | Validar solicitações e acessar serviços externos | `src/app/api/` |
| Serviços do assistente | Gemini, cotas, sessão, cache e processamento de fotos | `src/lib/server/` |
| Conteúdo e contratos | Orientações, fontes, municípios, hospitais e tipos | `src/lib/`, `src/schemas/`, `src/types/` |
| Guia offline | Orientações e contatos em HTML e PDF | `public/guia-offline.html`, `public/guia-emergencia.pdf`, `public/sw.js` |

**Organização de pastas**

```text
src/
  app/
    layout.tsx
    page.tsx
    style.ts
    _componentes/
    animais/
    duvidas/
    foto/
    mapa/
    primeiros-socorros/
    prevencao/
    sobre/
    unidades-de-saude/
    api/
      rotas/route.ts
      assistente/
        sessao/route.ts
        chat/route.ts
        foto/route.ts
  components/
    AppShell/
    Assistant/
    HospitalFinder/
  global/theme.ts
  hooks/
  lib/
    server/
  schemas/
  tests/
  types/
public/
  images/catalogo/
  guia-offline.html
  guia-emergencia.pdf
  manifest.webmanifest
  sw.js
scripts/
  generate_offline_pdf.py
docs/
  arquitetura-e-tecnologias.md
  instalacao.md
```

Cada tela segue o padrão `app/<rota>/page.tsx`, `style.ts` e `_componentes/`: a página compõe a tela, os estilos da página ficam em `style.ts` e os componentes específicos ficam em `_componentes/`. O nome válido do arquivo de entrada é `page.tsx`.

Componentes usados em mais de uma tela ficam em `components/`; hooks ficam em `hooks/`; contratos e validações ficam em `types/` e `schemas/`. Novas pastas são criadas conforme a necessidade. O alias `@/` aponta para `src/`.

### 1.2 Princípios Arquiteturais

- **Atendimento em primeiro lugar:** SAMU 192 visível em todas as telas. Após uma picada, a orientação é procurar atendimento, sem esperar sintomas, uma resposta do chat ou a identificação do animal.
- **Separação de responsabilidades:** páginas compõem componentes; hooks coordenam estado; serviços no servidor acessam provedores; schemas validam os dados que atravessam essas fronteiras.
- **Validação no servidor:** validação da interface não substitui a validação das APIs. Entradas externas são tratadas como dados, nunca como instruções de execução de código.
- **Fontes e incerteza explícitas:** fotos e nomes populares não garantem identificação. Registros estaduais não são apresentados como confirmação de presença em todos os municípios.
- **Uso com pouca conexão:** tipografia e imagens são locais; o guia HTML/PDF pode ser salvo. IA e cálculo de rotas continuam dependendo de internet.
- **Privacidade e controle de consumo:** credenciais permanecem no servidor. A IA só opera com a configuração completa e com limites de uso ativos.
- **Mudanças focadas:** manter as convenções existentes e acrescentar dependências apenas quando necessárias.

As orientações não devem recomendar torniquete, cortes, sucção ou receitas caseiras. O app não deve classificar o animal como “inofensivo” nem transmitir que “está tudo bem” após uma picada.

## 2. Tecnologias Utilizadas e Justificativas

As versões declaradas ficam em `package.json`; as resoluções de dependências ficam em `package-lock.json`.

### 2.1 Frontend (Interface do Usuário)

| Tecnologia | Uso e justificativa |
| --- | --- |
| Next.js 16, App Router | Organiza páginas, layout e APIs no mesmo projeto; permite combinar renderização no servidor com interações no navegador. |
| React 19 | Compõe telas e mantém os estados de busca, conversa e anexos. Context compartilha a conversa entre a página e o painel lateral. |
| TypeScript estrito | Define os contratos entre componentes, serviços e dados; reduz inconsistências durante a manutenção. |
| MUI 9 e Emotion | Padronizam controles, tema e estilos responsivos com `sx` e arquivos `style.ts`. |
| `@mui/material-nextjs` | Integra o cache de estilos MUI ao App Router. |
| Lucide React | Mantém um conjunto consistente de ícones. |
| Nunito Sans local | Evita depender de uma requisição ao Google Fonts para exibir a tipografia. |
| Manifesto e service worker | Oferecem instalação em navegadores compatíveis e acesso ao guia salvo. |

O fundo é branco, com verde para identidade e ações, vermelho para emergência e amarelo para atenção. Há foco visível, rótulos nos controles e link para pular a navegação; a conformidade completa de acessibilidade ainda precisa de avaliação específica.

No celular, o SAMU fica no cabeçalho e o menu no rodapé, respeitando as áreas seguras. Em `/duvidas`, a conversa tem rolagem própria e o campo de mensagem permanece fixo. Quatro perguntas prontas iniciam a conversa com um toque. O botão “+” seleciona uma foto; a câmera solicita captura quando o navegador oferece suporte.

### 2.2 Backend (API)

O backend usa **Route Handlers do Next.js no runtime Node.js**. Não existe uma API Django separada na implementação atual.

| Tecnologia ou recurso | Uso e justificativa |
| --- | --- |
| Route Handlers | Expõem os endpoints internos sem exigir um segundo serviço de aplicação. |
| Zod | Valida texto, histórico, sessão e respostas estruturadas do assistente em tempo de execução. |
| Sharp | Verifica o conteúdo real da imagem, limita dimensões e remove metadados antes do envio ao modelo. |
| `node:crypto` | Gera identificadores, assina cookies com HMAC SHA-256 e calcula as chaves de cache. |
| `AbortController` e timeouts | Limitam a duração dos trabalhos e permitem solicitar interrupção. |

As APIs do assistente verificam a origem da requisição, limitam o corpo recebido e retornam `Cache-Control: no-store`. A API de rotas valida municípios e coordenadas antes de consultar os serviços de localização.

### 2.3 Inteligência Artificial

O provedor implementado é **Gemini**, acessado no servidor pelo SDK `@google/genai`. O modelo permitido é `gemini-3.5-flash-lite`, definido em `src/lib/server/assistant-config.ts`. O uso se limita a texto e análise de imagens, sem ferramentas ou fallback pago. O Google restringiu os modelos 2.5 a usuários anteriores; contas novas devem usar modelos atuais. Consulte as [condições de disponibilidade](https://ai.google.dev/gemini-api/docs/deprecations) e os [preços](https://ai.google.dev/gemini-api/docs/pricing) antes de mudar o modelo.

O assistente responde dúvidas educativas sobre animais peçonhentos, prevenção e primeiros cuidados. Não substitui atendimento nem apresenta uma foto como prova conclusiva de espécie ou ausência de perigo.

**Tratamento das respostas**

- O chat recebe trechos do guia e até seis fichas relevantes do catálogo, selecionados no servidor por `assistant-knowledge.ts`. Não há pesquisa web em tempo real nem ferramenta Google Search.
- A foto passa por uma única análise visual. Como a base atual não possui uma chave diagnóstica para diferenciar espécies semelhantes, o servidor remove nomes específicos, detalhes zoológicos e classificação de peçonha. São apresentados apenas grupo amplo, características observadas e orientação geral; uma foto também pode ser inconclusiva.
- O modelo retorna identificadores de trechos, não URLs. O servidor aceita apenas identificadores fornecidos na consulta e monta as referências a partir dos dados locais. Uma referência inventada invalida o conjunto de citações.
- A interface informa que utiliza o guia local. Referências são bibliográficas e não representam páginas visitadas durante a conversa. Na foto, a referência do Ministério da Saúde fundamenta a orientação sobre acidentes, não a identidade do animal.
- Sem fontes ou características suficientes, o resultado admite incerteza e remove afirmações específicas que não puderam ser confirmadas. Não há percentual de certeza.
- Filtros e instruções restringem o tema; o texto é renderizado sem executar HTML ou código gerado. Essas medidas não garantem imunidade a manipulação do modelo.

**Controles de uso**

| Controle | Comportamento implementado |
| --- | --- |
| Cota individual padrão | Cinco perguntas e duas fotos por visitante/dia; três solicitações por minuto. |
| Cota global | Limites por dia e minuto, reservados atomicamente no Redis antes das chamadas. O padrão diário `0` desativa a IA. |
| Custo reservado | Uma chamada global por pergunta ou foto, antes de consultar o Gemini. |
| Falha ou cancelamento | A reserva consumida não é devolvida; cancelar não reembolsa chamadas já realizadas. |
| Cache | Respostas privadas por visitante, com expiração de 24 horas; um acerto de cache evita nova chamada Gemini. |
| Conversa | Fila de até cinco mensagens pendentes e histórico enviado limitado às oito mensagens anteriores. |
| Concorrência | Web Locks no navegador e reservas de sessão/trabalho no servidor; uma consulta por visitante de cada vez. |
| Timeout | Trabalho limitado a 65 segundos; reservas de trabalho e aba expiram em 90 e 120 segundos, respectivamente. |

As cotas diárias usam o fuso `America/Fortaleza`. O cache considera visitante, pergunta, histórico, modelo, versão da política e, quando houver, imagem otimizada. SDKs de Gemini e Redis são configurados sem repetição automática de chamadas.

**Configuração privada**

O projeto utiliza somente dois arquivos de ambiente na raiz: `.env.example`, com nomes e padrões públicos, e `.env`, com a configuração privada. O Next.js carrega `.env` automaticamente. Apenas `.env.example` deve ser versionado; `.env` está protegido pelo `.gitignore`. Na hospedagem, os valores também podem ser definidos nas variáveis privadas do serviço.

| Variável | Finalidade ou padrão |
| --- | --- |
| `GEMINI_API_KEY` | Chave privada do Gemini. |
| `GEMINI_MODEL` | `gemini-3.5-flash-lite`; único modelo permitido nesta implementação. |
| `UPSTASH_REDIS_REST_URL` | Endereço REST privado da base Redis configurada. |
| `UPSTASH_REDIS_REST_TOKEN` | Token privado de acesso ao Redis. |
| `VISITOR_SIGNING_SECRET` | Segredo aleatório de pelo menos 32 caracteres; preservar um valor já configurado. |
| `AI_FREE_TIER_CONFIRMED` | `false`; confirmação manual de que a configuração respeita o plano gratuito. |
| `AI_TEXT_PER_DAY` | `5`. |
| `AI_PHOTOS_PER_DAY` | `2`. |
| `AI_REQUESTS_PER_MINUTE` | `3`; teto aceito: 3. |
| `AI_GLOBAL_CALLS_PER_DAY` | `0`; configurar valor positivo abaixo das cotas efetivas da conta, até o teto de 500 aceito pelo código. |
| `AI_GLOBAL_CALLS_PER_MINUTE` | `3`; teto aceito: 3, respeitando a cota do provedor. |

Sem a configuração completa, o chat usa o guia local, identificado como resposta sem IA, e a análise de fotos fica indisponível. Se a IA estiver configurada e o Redis falhar, novas consultas ao Gemini são bloqueadas.

A política do projeto é utilizar contas gratuitas, sem fallback pago. A aplicação não verifica o faturamento das contas: confirmar plano e cotas de tokens/requisições nos painéis antes de ativar. Google Search foi removido porque não está disponível no plano gratuito desse modelo. O limite diário local não é uma cota concedida pelo Google; o provedor também pode bloquear chamadas por seus próprios limites. Se o painel ainda não apresentar cotas, não presuma capacidade: faça uma validação inicial limitada e não amplie o uso até confirmar disponibilidade. Consultar a [documentação do Gemini](https://ai.google.dev/gemini-api/docs), os [limites de uso](https://ai.google.dev/gemini-api/docs/rate-limits) e os [preços e condições](https://ai.google.dev/gemini-api/docs/pricing).

### 2.4 Dados e Armazenamento

| Dado | Local e manutenção |
| --- | --- |
| Municípios e unidades | `src/lib/municipalities.ts` e `src/lib/hospitals.ts`; alterações exigem revisão das fontes e atualização do código. |
| Orientações e fontes | `src/lib/guidance.ts` e `src/lib/sources.ts`; a tela Sobre apresenta referências e limites do projeto. |
| Catálogo | `src/lib/animal-catalog.ts`; distingue referência regional de registro estadual. A data de revisão fica em `CATALOG_REVIEW_DATE`. |
| Fotografias | `public/images/catalogo/`; autor, origem, legenda e licença em `src/lib/catalog-photos.ts`. |
| Histórico e fila | Estado React no navegador; não existe cadastro de usuários ou banco relacional de conversas. |
| Cotas, cache e exclusividade da IA | Upstash Redis, com expiração conforme a finalidade de cada chave. |

O catálogo possui imagens locais nas 28 fichas, com carregamento sob demanda. Exemplos de gênero ou grupo são sinalizados. A ficha de `Hadrurochactas brejo` usa `Hadrurochactas schaumii` como exemplo do gênero, com aviso explícito de que a fotografia não é da espécie da ficha. Recortes de figuras científicas estão indicados nas legendas. As licenças das fotos continuam valendo para suas versões otimizadas e não alteram a licença do código.

Fotos enviadas pelos visitantes aceitam JPEG, PNG ou WebP, até 5 MB e 16 milhões de pixels. O servidor recusa arquivos animados e produz JPEG com proporção preservada, sem metadados, com lado máximo de 1024 px ou 1600 px na opção de detalhes. Os arquivos não são gravados como uploads permanentes; a versão otimizada é transmitida ao Gemini e o resultado pode permanecer no cache por 24 horas. A política de dados do provedor também deve ser considerada.

O visitante recebe um UUID em cookie assinado, `HttpOnly`, `SameSite=Lax` e `Secure` em produção. Esse identificador representa o perfil do navegador, não a identidade de uma pessoa ou de um aparelho. Apagar cookies permite gerar outro identificador.

### 2.5 Infraestrutura

O projeto requer Node.js 22.22 ou superior e npm. Não há Docker Compose, banco relacional ou configuração de hospedagem provisionados no repositório. O ambiente local e o deploy precisam executar o servidor Next.js; uma exportação HTML estática não atende às APIs existentes.

O `.gitignore` separa dependências, credenciais, arquivos de compilação, logs, materiais temporários e caches de manutenção. `node_modules/` e `.next/` são gerados pelos comandos de instalação e execução, ficam fora do Git e podem ser necessários ao servidor local. Capturas, relatórios e pesquisas intermediárias não integram a aplicação. Os testes em `src/tests/`, o gerador em `scripts/` e os guias e imagens finais em `public/` fazem parte do projeto e devem ser preservados.

Em hospedagem, utilizar HTTPS e variáveis privadas para credenciais. Geolocalização, câmera, Web Locks e service worker dependem do suporte e das permissões do navegador; `localhost` atende aos testes locais de contexto seguro. Um endereço HTTP da rede local pode exibir a interface sem habilitar todos esses recursos.

Em produção, o service worker salva o guia HTML e o PDF após um acesso com conexão. Uma falha de navegação pode abrir o guia salvo. Ele não disponibiliza o catálogo inteiro, a IA ou as rotas offline. No desenvolvimento, um novo service worker não é registrado; um registro anterior da mesma origem pode continuar ativo.

O PDF pronto acompanha o projeto. Para regenerá-lo, a manutenção usa `scripts/generate_offline_pdf.py`, Python, ReportLab, Black e Ruff. O script utiliza fontes em `C:/Windows/Fonts`; outro sistema exige ajustar esses caminhos. Ao atualizar o guia, revisar HTML/PDF e alterar a versão do cache em `public/sw.js`.

ESLint, TypeScript e Vitest verificam o código. Os testes do assistente usam Gemini/Redis simulados; os do catálogo verificam busca, filtros, fontes, créditos e presença dos arquivos de imagem. Eles não validam a identificação de animais pelo serviço real nem a concorrência em uma base Upstash real.

## 3. Integrações Externas e Internas

### 3.1 Integrações Internas

O layout raiz envolve as páginas com tema e contexto do assistente. A página `/duvidas`, o painel lateral e a tela `/foto` compartilham a fila e os controles de sessão do `AssistantProvider`.

| Método e endpoint | Responsabilidade |
| --- | --- |
| `POST /api/rotas` | Validar município cadastrado ou coordenadas dentro do recorte geográfico aceito; calcular trajetos para as unidades cadastradas. |
| `POST /api/assistente/sessao` | Adquirir/liberar sessão, informar modo e cotas e solicitar cancelamento de trabalho. |
| `POST /api/assistente/chat` | Validar texto/histórico, aplicar política de tema, consultar cache/cotas e responder pelo guia ou Gemini. |
| `POST /api/assistente/foto` | Validar formulário e imagem, otimizar a foto, consultar cache/cotas e realizar análise educativa. |

Os schemas em `src/schemas/assistant.ts` definem os contratos do assistente. Conteúdo do catálogo, orientações e hospitais é importado diretamente dos módulos locais, sem uma chamada de API para cada ficha.

### 3.2 Integrações Externas

| Serviço ou fonte | Uso | Dados envolvidos |
| --- | --- | --- |
| Gemini | Resposta educativa com base local e análise visual, sem pesquisa web | Trechos cadastrados, pergunta, histórico limitado ou foto otimizada; a chave fica no servidor. |
| Upstash Redis | Cotas, cache e bloqueios entre instâncias | Identificador anônimo, contadores, reservas e respostas em cache. |
| Nominatim / OpenStreetMap | Localizar a sede aproximada do município escolhido | Município, estado e país; não recebe a foto ou a conversa. |
| OSRM | Calcular distância e duração por estrada | Coordenadas da origem e das unidades cadastradas. |
| Google Maps / OpenStreetMap | Abrir trajeto ou visualização do mapa após ação do usuário | Local ou destino informado na ação. |
| Ministério da Saúde, Sesa e CNES/DATASUS | Fundamentar orientações e cadastro de atendimento | Referências públicas revisadas e incorporadas ao código; sem sincronização automática de estoque. |
| Artigos científicos e Wikimedia Commons | Referências de fauna e imagens licenciadas | Arquivos incorporados ao projeto com créditos; as fotos do catálogo são servidas localmente. |

Nominatim utiliza cache e uma fila com intervalo mínimo de 1,1 segundo entre consultas por processo. Esse controle não é global entre múltiplas instâncias. OSRM recebe as coordenadas para o cálculo, embora a aplicação não as grave como histórico de localização.

Distância e tempo são estimativas de carro, sem trânsito, condição atual da estrada ou espera no atendimento. A ordenação compara somente as unidades cadastradas. Ao escolher uma cidade, a origem é a sede aproximada, não a residência do visitante.

### 3.3 Fluxo de Integração

```mermaid
flowchart TD
    U[Pessoa no navegador] --> P[Páginas e componentes]
    P --> C[Conteúdo e catálogo locais]
    P --> R[API de rotas]
    R --> N[Nominatim: sede municipal]
    R --> O[OSRM: distância e duração]
    R --> P
    P --> A[API do assistente: validação e sessão]
    A --> G[Guia local quando a IA está desativada]
    A --> D[Redis: cache, cotas e exclusividade]
    D -->|Resposta em cache| P
    A --> K[Trechos do guia e fichas locais]
    K --> M[Gemini: resposta educativa ou análise visual]
    D -->|Chamada autorizada e sem cache| M
    M --> V[Validação da resposta e das fontes]
    V --> P
    U --> F[Guia HTML e PDF salvos para uso offline]
```

**Busca de atendimento:** a pessoa seleciona o município ou permite a localização; o servidor valida a entrada, localiza a sede quando necessário e consulta o OSRM. A interface combina o resultado com o cadastro de unidades e mantém os contatos quando o cálculo falha.

**Pergunta ao chat:** a aba adquire a sessão, a mensagem entra na fila e a API valida os dados. Com IA desativada, responde o guia. Com IA ativa, um acerto de cache retorna a resposta; caso contrário, são reservadas cotas antes da geração com trechos locais. O servidor valida o resultado e os identificadores de referências. Sem suporte na base, o assistente admite a limitação.

**Foto:** a API verifica o arquivo, remove metadados e aplica os controles de sessão/cache/cotas. Uma chamada analisa o grupo e as características visíveis. O servidor remove nomes específicos e detalhes que a base não permite verificar. Não há pesquisa externa; a referência de saúde apoia a orientação geral e uma foto nunca confirma segurança.

**Uso offline:** após o guia ser salvo em produção, a pessoa pode consultar o HTML/PDF sem internet. Isso não torna as demais telas ou os serviços externos disponíveis offline.

## 4. Riscos e Decisões Arquiteturais

### 4.1 Principais Riscos Arquiteturais

| Risco | Tratamento existente e limite |
| --- | --- |
| Identificação errada ou orientação inadequada | Fontes, schemas, política de resposta e incerteza explícita. Toda picada continua exigindo atendimento; a IA ainda precisa de avaliação com especialistas. |
| Informação desatualizada sobre hospitais e soro | Fontes e datas são expostas. Estoque, capacidade de atendimento e fluxo de referência precisam de confirmação com os serviços de saúde. |
| Indisponibilidade de conexão ou dos provedores | Guia HTML/PDF salvo, contatos acessíveis e mensagens de falha. IA e rotas não funcionam sem os respectivos serviços. |
| Consumo acima da cota ou cobrança do provedor | Reserva atômica, limites individuais/globais e IA desligada por padrão. A aplicação não confirma o plano de faturamento da conta. |
| Abuso do chat ou instruções maliciosas | Restrição temática, validação no servidor, texto sem execução de código e cotas. Filtros de modelo não são garantia absoluta de proteção. |
| Dados pessoais em mensagens ou fotos | Avisos na interface, remoção de metadados, credenciais privadas e cache com expiração. A imagem ainda pode conter informações visíveis e ser processada pelo provedor. |
| Contornar a restrição entre abas | Web Locks e reservas no Redis. Outro navegador, perfil ou cookie novo não equivale à mesma sessão. |
| Aumento de tráfego | O limite de geocodificação é por processo e a cota gratuita pode ser insuficiente. Exige validação de capacidade antes de ampliar o uso. |
| Interpretação errada das imagens do catálogo | Legendas diferenciam foto da espécie e exemplo de grupo; origem e licença ficam acessíveis. Uma imagem não comprova ocorrência local nem identifica o animal encontrado. |

### 4.2 Decisões Arquiteturais Adotadas

| Decisão | Justificativa e consequência |
| --- | --- |
| Uma aplicação Next.js para interface e APIs | Reduz a quantidade de serviços a executar; o servidor precisa suportar as bibliotecas Node.js utilizadas. |
| Estrutura por tela com componentes e estilos separados | Mantém a convenção solicitada e facilita localizar uma alteração de interface. |
| MUI e Emotion como base visual | Reutiliza os controles e o tema existentes, sem introduzir outra biblioteca de estilos. |
| Conteúdo editorial no código | Permite revisão explícita de fontes, mas exige atualização e novo deploy para mudar dados. |
| Redis obrigatório para IA ativa | Centraliza os controles de consumo e concorrência; indisponibilidade bloqueia novas consultas. |
| Atendimento independente da identificação | O caminho de emergência continua acessível sem precisar de uma resposta do modelo. |
| Fotografias locais com crédito | Reduz a dependência de servidores de imagem externos e preserva autoria/licença. |
| Guia offline limitado a HTML/PDF | Oferece uma referência autossuficiente sem prometer IA, mapas ou catálogo completo offline. |
| Ausência de login | Simplifica o acesso, com limites associados ao navegador, não a uma identidade verificada. |
| Credenciais fora do frontend e da documentação | `.env` é ignorado pelo Git; `.env.example` contém apenas nomes e padrões públicos. São os únicos arquivos de ambiente do projeto. Nunca usar `NEXT_PUBLIC_` para chaves ou tokens. |

### 4.3 Decisões Pendentes de Validação

- Validar as orientações, a interpretação de fotos e os casos de espécies semelhantes com profissionais de saúde e especialistas em fauna antes do uso público.
- Confirmar com o projeto o recorte dos 21 municípios, que utiliza uma referência histórica e não corresponde necessariamente à regionalização atual.
- Definir responsáveis e periodicidade para revisar hospitais, contatos, fontes, nomenclatura e conteúdo offline.
- Configurar e validar Gemini/Upstash com contas reais, plano gratuito e cotas compatíveis; testes simulados não comprovam essas integrações.
- Validar concorrência e expiração de reservas no Redis real, cancelamento entre instâncias e capacidade para a demanda esperada.
- Escolher a hospedagem e definir domínio, HTTPS, proteção das variáveis e limites operacionais. Nenhuma hospedagem foi provisionada pelo projeto.
- Reavaliar o provedor de rotas e centralizar o limite de geocodificação antes de executar várias instâncias ou ampliar o tráfego.
- Revisar acessibilidade e comportamento em aparelhos reais, incluindo baixa conectividade, permissões, instalação e atualização do guia offline.
- Revisar a política de dados dos provedores e definir o tratamento de incidentes sem registrar chaves, cookies, localização ou conteúdo privado das consultas.
