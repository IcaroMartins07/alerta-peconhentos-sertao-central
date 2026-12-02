"use client";
import { Box, Typography, Link, Alert } from "@mui/material";
import { sources, REVIEW_DATE } from "@/lib/sources";
import { municipalities } from "@/lib/municipalities";
import { aboutStyles as s } from "../style";
const references = [
  ["Acidentes por animais peçonhentos · Ministério da Saúde", sources.general],
  [
    "Hospitais de referência do Ceará · cadastro publicado em 2026",
    sources.hospitals,
  ],
  ["CIATox Ceará · contato de emergência", sources.ciatox],
  ["Cobras · orientações do Ministério da Saúde", sources.cobra],
  ["Escorpiões · orientações do Ministério da Saúde", sources.escorpiao],
  ["Aranhas · orientações do Ministério da Saúde", sources.aranha],
  [
    "Primeiros socorros e prevenção · Secretaria da Saúde do Paraná",
    sources.firstAid,
  ],
  ["Recorte histórico de 21 municípios · pesquisa da UECE", sources.regional],
];
export function AboutProject(): React.JSX.Element {
  return (
    <>
      <Box sx={s.grid}>
        <Box sx={s.panel}>
          <Typography component="h2">Ciência perto de quem precisa</Typography>
          <Typography>
            O Alerta Peçonhentos Sertão Central é um projeto do Ceará
            Científico. Seu objetivo é facilitar o acesso a orientações de
            emergência para moradores, trabalhadores rurais, romeiros e
            visitantes.
          </Typography>
          <Typography>
            O conteúdo usa linguagem simples e fontes públicas de saúde. O guia
            de emergência pode ser salvo no celular para consulta sem internet.
          </Typography>
          <Typography component="h2" sx={{ mt: 4 }}>
            Como usar com segurança
          </Typography>
          <Typography>
            O app não faz diagnóstico nem confirma espécies por foto. Após uma
            picada ou ferroada, procure o hospital. O tratamento e a necessidade
            de soro são definidos pela equipe de saúde.
          </Typography>
          <Typography>
            Os endereços, contatos e tipos de antiveneno foram consultados em{" "}
            {REVIEW_DATE}. O cadastro não informa o estoque atual. Confirme o
            destino com o SAMU 192 ou o CIATox Ceará.
          </Typography>
          <Typography>
            Distância e tempo são estimativas por estrada. Ao escolher o
            município, a saída é um ponto aproximado da sede; na zona rural, use
            sua localização. Rotas comparam apenas unidades com coordenadas
            confirmadas pelo CNES e não incluem trânsito ou tempo de espera.
          </Typography>
          <Typography component="h2" sx={{ mt: 4 }}>
            Sua privacidade
          </Typography>
          <Typography>
            A localização só é solicitada quando você toca no botão. Ela é usada
            para calcular rotas, sem cadastro ou armazenamento pelo app. Para
            esse cálculo, as coordenadas são enviadas ao serviço de rotas OSRM.
            O mapa usa OpenStreetMap e o trajeto externo abre no Google Maps.
          </Typography>
          <Typography variant="body2">
            Os serviços externos têm suas próprias políticas de privacidade. O
            cálculo de rotas e os mapas precisam de internet.
          </Typography>
          <Typography sx={{ mt: 2 }}>
            O assistente usa um identificador anônimo neste navegador para
            controlar limites, sem exigir cadastro. A conversa permanece
            temporariamente na aba. Com a IA ativa, perguntas e imagens
            otimizadas são enviadas ao Google; o plano gratuito pode usar esse
            conteúdo para melhorar os produtos. Não envie pessoas ou dados
            pessoais. As fotos originais não são guardadas pelo app; respostas
            de IA podem ser mantidas por até 24 horas para evitar consultas
            repetidas. Você pode limpar a conversa ou encerrar o assistente.
          </Typography>
        </Box>
        <Box sx={s.panel}>
          <Typography component="h2">Fontes oficiais</Typography>
          <Typography>
            Consulta das fontes: {REVIEW_DATE}. Abra os links para verificar o
            conteúdo original.
          </Typography>
          <Box sx={s.sources}>
            {references.map(([title, url]) => (
              <Link
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {title} ↗
              </Link>
            ))}
          </Box>
          <Alert severity="info" sx={{ mt: 3 }}>
            Projeto educativo com base em fontes oficiais. Esta aplicação não é
            um canal oficial do SAMU, SUS ou das secretarias de saúde.
          </Alert>
          <Typography variant="body2" sx={{ mt: 3 }}>
            Mapas:{" "}
            <Link
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
            >
              © OpenStreetMap contributors
            </Link>
            . Rotas:{" "}
            <Link
              href="https://project-osrm.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              OSRM
            </Link>
            . Imagem decorativa da página inicial gerada por IA, sem finalidade
            de diagnóstico.
          </Typography>
        </Box>
      </Box>
      <Box sx={s.municipalities}>
        <Typography component="h2" variant="h3">
          21 municípios no recorte do projeto
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          O projeto adota o recorte histórico de macrorregião citado na pesquisa
          da UECE. Ele difere das divisões atuais de planejamento e de saúde do
          Ceará.
        </Typography>
        <ul>
          {municipalities.map((city) => (
            <li key={city}>{city}</li>
          ))}
        </ul>
      </Box>
    </>
  );
}
