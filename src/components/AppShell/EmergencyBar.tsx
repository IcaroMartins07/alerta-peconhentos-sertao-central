"use client";
import { Box, Button, Typography } from "@mui/material";
import { Phone, TriangleAlert, Headset } from "lucide-react";
import { CIATOX_PHONE } from "@/lib/sources";
import { shellStyles as s } from "./style";
export function EmergencyBar(): React.JSX.Element {
  return (
    <Box
      component="aside"
      aria-label="Contatos de emergência"
      sx={{ ...s.emergency, display: { xs: "none", md: "block" } }}
    >
      <Box sx={s.emergencyInner}>
        <Box sx={s.alertText}>
          <TriangleAlert size={26} />
          <Typography>
            <strong>Foi picado?</strong> Procure atendimento imediatamente.
            <span className="detail"> Não espere os sintomas.</span>
          </Typography>
        </Box>
        <Box sx={s.emergencyActions}>
          <Button
            href="tel:192"
            startIcon={<Phone size={16} />}
            sx={{
              bgcolor: "#fff",
              color: "#a71424",
              "&:hover": { bgcolor: "#fff3f3" },
            }}
          >
            Ligar SAMU 192
          </Button>
          <Button
            href={`tel:${CIATOX_PHONE}`}
            startIcon={<Headset size={16} />}
            variant="outlined"
            sx={{
              color: "#fff",
              borderColor: "#ffffffaa",
              "&:hover": { borderColor: "#fff", bgcolor: "#ffffff15" },
            }}
          >
            CIATox Ceará
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
