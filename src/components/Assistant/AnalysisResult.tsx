"use client";
import { Alert, Box, Chip, Link, Stack, Typography } from "@mui/material";
import type { AssistantReply } from "@/schemas/assistant";
import { EDUCATIONAL_NOTICE, isTrustedSource } from "@/lib/assistant-policy";
const risks = {
  potencialmente_peconhento: "Pode ser peçonhento",
  venenoso: "Pode ser venenoso",
  sem_indicios: "Peçonha não confirmada pela análise",
  indeterminado: "Risco indeterminado",
  nao_aplicavel: "Não se aplica",
};
export function AnalysisResult({
  reply,
}: {
  reply: AssistantReply;
}): React.JSX.Element {
  const animal = reply.analysis;
  if (
    animal?.tipoResposta === "objeto" ||
    animal?.tipoResposta === "inconclusivo"
  )
    return (
      <Typography sx={{ whiteSpace: "pre-wrap" }}>{reply.text}</Typography>
    );
  return (
    <Stack spacing={2}>
      {animal && (
        <>
          <Chip
            label={
              animal.identificacao === "provavel"
                ? "Identificação provável • educacional"
                : "Espécie não confirmada"
            }
            sx={{ alignSelf: "flex-start", maxWidth: "100%" }}
          />
          <Box>
            <Typography variant="h6">
              {animal.nomePopular || animal.grupo || "Animal observado"}
            </Typography>
            {animal.nomeCientifico && (
              <Typography sx={{ fontStyle: "italic" }}>
                {animal.nomeCientifico}
              </Typography>
            )}
            <Typography sx={{ fontWeight: 800, mt: 1 }}>
              {risks[animal.risco]}
            </Typography>
          </Box>
        </>
      )}
      <Typography sx={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
        {reply.text}
      </Typography>
      {animal && (
        <>
          {animal.descricao && <Typography>{animal.descricao}</Typography>}
          {animal.caracteristicas.length > 0 && (
            <Box>
              <Typography sx={{ fontWeight: 800 }}>
                Características observadas
              </Typography>
              <Box component="ul" sx={{ pl: 2.5, my: 1 }}>
                {animal.caracteristicas.map((text, index) => (
                  <li key={index}>{text}</li>
                ))}
              </Box>
            </Box>
          )}
          {(
            [
              ["Habitat", animal.habitat],
              ["Alimentação", animal.alimentacao],
              ["Comportamento", animal.comportamento],
            ] as const
          ).map(
            ([label, text]) =>
              text && (
                <Box key={label}>
                  <Typography sx={{ fontWeight: 800 }}>{label}</Typography>
                  <Typography>{text}</Typography>
                </Box>
              ),
          )}
          {animal.orientacoes.map((text, index) => (
            <Typography key={index}>{text}</Typography>
          ))}
          <Alert severity="warning">{EDUCATIONAL_NOTICE}</Alert>
        </>
      )}
      {reply.sources.length > 0 && (
        <Box>
          <Typography sx={{ fontWeight: 800, mb: 1 }}>
            Referências do guia
          </Typography>
          <Stack spacing={1}>
            {reply.sources
              .filter((source) => isTrustedSource(source.url))
              .map((source) => (
                <Link
                  href={source.url}
                  key={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ overflowWrap: "anywhere" }}
                >
                  {source.title}
                </Link>
              ))}
          </Stack>
        </Box>
      )}
    </Stack>
  );
}
