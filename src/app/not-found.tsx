"use client";
import { Box, Typography, Button } from "@mui/material";
import Link from "next/link";
import { shellStyles } from "@/components/AppShell/style";
export default function NotFound(): React.JSX.Element {
  return (
    <Box component="main" id="conteudo" sx={shellStyles.main}>
      <Typography variant="h2" component="h1" sx={{ mb: 2 }}>
        Esta página não foi encontrada.
      </Typography>
      <Typography sx={{ mb: 3 }}>
        Se houve picada ou ferroada, procure atendimento e ligue 192 para pedir
        ajuda.
      </Typography>
      <Button component={Link} href="/" variant="contained">
        Voltar ao início
      </Button>
    </Box>
  );
}
