"use client";
import Link from "next/link";
import { Box, Button, Typography } from "@mui/material";
import { Camera, MessageCircle } from "lucide-react";
export function MobileActions(): React.JSX.Element {
  return (
    <Box sx={{ display: { xs: "grid", md: "none" }, gap: 2, mb: 3 }}>
      <Box
        sx={{ bgcolor: "primary.main", color: "#fff", p: 3, borderRadius: 4 }}
      >
        <Typography
          sx={{
            fontSize: "0.7rem",
            letterSpacing: 1.5,
            fontWeight: 850,
            mb: 2,
          }}
        >
          FOTO DO ANIMAL
        </Typography>
        <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
          <Camera size={34} />
          <Typography variant="h3">Identificar por foto</Typography>
        </Box>
        <Typography variant="body2" sx={{ my: 2, color: "#f2fff5" }}>
          Use uma foto tirada de longe. Não se aproxime nem atrase o
          atendimento.
        </Typography>
        <Button
          component={Link}
          href="/foto"
          fullWidth
          sx={{
            bgcolor: "#fff",
            color: "primary.dark",
            "&:hover": { bgcolor: "#edf7ef" },
          }}
        >
          Abrir câmera
        </Button>
      </Box>
      <Button
        component={Link}
        href="/duvidas"
        variant="outlined"
        startIcon={<MessageCircle size={22} />}
        sx={{ minHeight: 62, bgcolor: "#fff" }}
      >
        Tirar dúvidas sobre os animais
      </Button>
    </Box>
  );
}
