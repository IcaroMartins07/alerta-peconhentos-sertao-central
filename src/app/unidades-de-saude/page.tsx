"use client";
import { Box } from "@mui/material";
import { PageHeading } from "@/components/PageHeading";
import { SafetyNotice } from "@/components/SafetyNotice";
import { Units } from "./_componentes/Units";
import { unitsStyles as s } from "./style";
export default function UnitsPage(): React.JSX.Element {
  return (
    <Box component="main" id="conteudo" sx={s.main}>
      <PageHeading
        eyebrow="Unidades de saúde"
        title="Encontre uma referência para o atendimento."
        description="Veja contatos e os tipos de soro registrados na lista oficial. Confirme o destino com o SAMU: o estoque e a capacidade de atendimento podem mudar."
      />
      <SafetyNotice />
      <Units />
    </Box>
  );
}
