"use client";
import { Box } from "@mui/material";
import { PageHeading } from "@/components/PageHeading";
import { SafetyNotice } from "@/components/SafetyNotice";
import { PreventionGuide } from "./_componentes/PreventionGuide";
import { preventionStyles as s } from "./style";
export default function PreventionPage(): React.JSX.Element {
  return (
    <Box component="main" id="conteudo" sx={s.main}>
      <PageHeading
        eyebrow="Prevenção"
        title="Pequenos cuidados protegem nossa gente."
        description="Medidas para reduzir acidentes em casa, no trabalho rural e durante as visitas ao Sertão Central."
      />
      <PreventionGuide />
      <SafetyNotice />
    </Box>
  );
}
