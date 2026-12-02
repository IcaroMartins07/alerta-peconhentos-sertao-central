"use client";
import { Box, Typography, Link } from "@mui/material";
import { HospitalFinder } from "@/components/HospitalFinder";
import { sources, REVIEW_DATE } from "@/lib/sources";
import { unitsStyles as s } from "../style";
export function Units(): React.JSX.Element {
  return (
    <Box sx={s.content}>
      <HospitalFinder full />
      <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
        Cadastro consultado em {REVIEW_DATE}. Fonte:{" "}
        <Link
          href={sources.hospitals}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ministério da Saúde · hospitais de referência no Ceará
        </Link>
        , publicado em 2026. Esta é uma seleção de referências da região. A
        equipe do SAMU pode indicar outra unidade conforme o acidente e a
        disponibilidade.
      </Typography>
    </Box>
  );
}
