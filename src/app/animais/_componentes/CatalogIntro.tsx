import { Box, Typography } from "@mui/material";
export function CatalogIntro(): React.JSX.Element {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography
        variant="caption"
        sx={{ color: "primary.main", fontWeight: 850, letterSpacing: 1.4 }}
      >
        CATÁLOGO REGIONAL
      </Typography>
      <Typography
        component="h1"
        sx={{
          fontSize: { xs: "1.9rem", md: "2.6rem" },
          fontWeight: 900,
          letterSpacing: "-.7px",
          mt: 1,
          mb: 1,
          lineHeight: 1.2,
        }}
      >
        Animais peçonhentos
      </Typography>
      <Typography
        color="text.secondary"
        sx={{ fontSize: ".9rem", maxWidth: 680 }}
      >
        Espécies e grupos com referências no Sertão Central e no Ceará.
      </Typography>
      <Box
        role="note"
        sx={{
          mt: 2,
          py: 1.3,
          px: 1.5,
          bgcolor: "#fff9e9",
          borderLeft: "3px solid #d6a336",
          borderRadius: 1,
        }}
      >
        <Typography sx={{ fontSize: ".83rem", lineHeight: 1.6 }}>
          <strong>Houve picada ou ferroada?</strong> Vá ao hospital, mesmo sem
          sintomas. Não espere identificar o animal.
        </Typography>
      </Box>
    </Box>
  );
}
