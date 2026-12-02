# Instalação

Este guia explica como executar o **Alerta Peçonhentos Sertão Central** na sua máquina. Os exemplos usam PowerShell no Windows.

O catálogo, as orientações e o chat no modo guia funcionam sem credenciais de IA. O cálculo de rotas depende de internet; a análise de fotos exige configurar Gemini e Redis.

## Pré-requisitos (dependências)

- **Node.js 22.22 ou superior**, com npm incluído.
- **Git**, se for obter o projeto por clonagem.
- Navegador atualizado e internet para instalar as dependências.

Confira as ferramentas no terminal:

```powershell
node --version
npm --version
git --version
```

Python, Docker e banco de dados relacional não são necessários para rodar a aplicação. Python é utilizado apenas na manutenção do gerador do PDF.

## Primeira Etapa — Obter o projeto

Abra o terminal na pasta em que deseja guardar o projeto. Substitua `URL_DO_REPOSITORIO` pela URL Git fornecida pelo responsável:

```powershell
git clone "URL_DO_REPOSITORIO" emergencia
cd emergencia
```

Se recebeu um ZIP, extraia-o e abra o terminal na pasta que contém `package.json`. Se já tem a pasta `emergencia` na máquina, abra o terminal nela e siga para a próxima etapa.

Todos os comandos a seguir devem ser executados nessa pasta.

## Segunda Etapa — Instalar as dependências

```powershell
npm ci
```

Esse comando instala as versões registradas em `package-lock.json`. Aguarde a conclusão sem erros.

**IA opcional:** para ativar fotos e respostas do Gemini, configure as variáveis descritas em [2.3 Inteligência Artificial](arquitetura-e-tecnologias.md#23-inteligência-artificial). Se ainda não existir um arquivo privado, crie-o assim:

```powershell
if (-not (Test-Path -LiteralPath .env)) {
  Copy-Item -LiteralPath .env.example -Destination .env
}
```

Use somente `.env.example` (modelo público) e `.env` (configuração privada), ambos na raiz. Preencha as credenciais somente em `.env`, preserve configurações existentes e não envie seus valores para o Git, documentação ou logs. O `.gitignore` mantém `.env` fora do versionamento e permite `.env.example`. Mantenha a IA desativada até conferir contas, cotas e plano gratuito. Essa configuração não é necessária para seguir este guia no modo básico.

Para a IA, use `GEMINI_MODEL=gemini-3.5-flash-lite`. Após confirmar contas gratuitas e disponibilidade, defina `AI_FREE_TIER_CONFIRMED=true` e um `AI_GLOBAL_CALLS_PER_DAY` positivo, compatível com a conta. O valor `0` bloqueia a IA. A IA usa as referências já cadastradas no guia, sem pesquisa web em tempo real. Não configure faturamento para habilitar recursos pagos.

## Terceira Etapa — Rodar a aplicação

```powershell
npm run dev
```

Quando o terminal informar que o servidor está pronto, abra [http://localhost:3000](http://localhost:3000). Se o Next.js escolher outra porta, use o endereço exibido no terminal. Para encerrar, pressione `Ctrl+C`.

Se quiser usar a porta 3004:

```powershell
npm run dev -- --port 3004
```

Nesse caso, abra [http://localhost:3004](http://localhost:3004). Se alterar `.env`, encerre e inicie o servidor novamente.

## Etapa de Testes — Verificar se está tudo certo

Em outro terminal, dentro da pasta do projeto, execute:

```powershell
npm test
npm run typecheck
npm run lint
npm run build
```

| Comando | O que verifica |
| --- | --- |
| `npm test` | Testes do assistente e do catálogo, incluindo a presença dos arquivos de imagem. |
| `npm run typecheck` | Tipos TypeScript, sem gerar arquivos de aplicação. |
| `npm run lint` | Regras de análise do código. |
| `npm run build` | Compilação da versão de produção. |

O resultado esperado é: testes aprovados e demais comandos concluídos sem erros. Gemini e Redis são simulados nos testes automatizados; não é preciso fornecer chaves para executá-los.

Confira também no navegador:

1. Abra `/animais`, busque um nome e abra uma ficha: imagem, crédito e fonte devem aparecer.
2. Abra `/duvidas` e toque em uma pergunta pronta: o modo guia deve responder sem exigir Gemini.
3. Reduza a largura da janela: SAMU no cabeçalho, menu inferior e campo de mensagem fixo na tela de dúvidas.
4. Abra a opção de salvar o guia e confira o HTML e o PDF.

**Para testar o guia offline**, encerre o servidor de desenvolvimento. Depois de um build aprovado, execute:

```powershell
npm run start
```

Abra o endereço informado, aguarde a ativação do service worker com internet e confira o guia salvo ao desligar a conexão. Esse recurso é registrado em produção; não espere que IA, rotas ou todas as telas funcionem offline.

**Se algo falhar:** confirme a versão do Node.js e se está na pasta de `package.json`; execute `npm ci` novamente se faltarem dependências. Porta ocupada pode ser resolvida escolhendo outra porta. Se o guia estiver antigo, remova o service worker da origem nas ferramentas do navegador e recarregue com conexão. Erros de Gemini/Redis exigem conferir a configuração privada, sem publicar os valores.
