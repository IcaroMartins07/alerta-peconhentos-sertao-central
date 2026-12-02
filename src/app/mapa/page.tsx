"use client";
import { Box } from "@mui/material";
import { PageHeading } from "@/components/PageHeading";
import { SafetyNotice } from "@/components/SafetyNotice";
import { RegionalMap } from "./_componentes/RegionalMap";
import { mapStyles as s } from "./style";
export default function MapPage(): React.JSX.Element {
  return (
    <Box component="main" id="conteudo" sx={s.main}>
      <PageHeading
        eyebrow="Mapa"
        title="Saiba onde buscar atendimento."
        description="Calcule o deslocamento até referências da região e consulte a localização. As estimativas não incluem trânsito, condição das estradas ou tempo de espera."
      />
      <SafetyNotice />
      <RegionalMap />
    </Box>
  );
}
