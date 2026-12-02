"use client";
import { Box } from "@mui/material";
import { PageHeading } from "@/components/PageHeading";
import { AboutProject } from "./_componentes/AboutProject";
import { aboutStyles as s } from "./style";
export default function AboutPage(): React.JSX.Element {
  return (
    <Box component="main" id="conteudo" sx={s.main}>
      <PageHeading
        eyebrow="Sobre"
        title="Informação que ajuda a cuidar."
        description="Um projeto do Ceará Científico para aproximar as orientações de saúde de quem vive e visita o Sertão Central."
      />
      <AboutProject />
    </Box>
  );
}
