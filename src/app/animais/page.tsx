"use client";
import { Suspense } from "react";
import { Box, Skeleton } from "@mui/material";
import { CatalogIntro } from "./_componentes/CatalogIntro";
import { RegionalCatalog } from "./_componentes/RegionalCatalog";
import { catalogStyles as s } from "./style";
export default function AnimalsPage(): React.JSX.Element {
  return (
    <Box component="main" id="conteudo" sx={s.main}>
      <CatalogIntro />
      <Suspense fallback={<Skeleton variant="rounded" height={300} />}>
        <RegionalCatalog />
      </Suspense>
    </Box>
  );
}
