"use client";
import { Box } from "@mui/material";
import { PageHeading } from "@/components/PageHeading";
import { SafetyNotice } from "@/components/SafetyNotice";
import { EmergencyGuide } from "./_componentes/EmergencyGuide";
import { aidStyles as s } from "./style";
export default function FirstAidPage(): React.JSX.Element {
  return (
    <Box component="main" id="conteudo" sx={s.main}>
      <PageHeading
        eyebrow="Primeiros socorros"
        title="Aja agora. Não espere os sintomas."
        description="Após uma picada ou ferroada de cobra, escorpião ou aranha, procure um hospital imediatamente. Estes passos ajudam até você receber atendimento."
      />
      <SafetyNotice />
      <EmergencyGuide />
    </Box>
  );
}
