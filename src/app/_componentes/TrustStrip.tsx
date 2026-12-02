"use client";
import { Box, Typography } from "@mui/material";
import { ShieldCheck, MapPin, Cross } from "lucide-react";
import { homeStyles as s } from "../style";
const items = [
  {
    icon: ShieldCheck,
    title: "Orientações de saúde pública",
    text: "Informações baseadas em fontes oficiais de saúde.",
  },
  {
    icon: MapPin,
    title: "Cuidado perto de você",
    text: "Referências de atendimento no Sertão Central.",
  },
  {
    icon: Cross,
    title: "Atendimento pelo SUS",
    text: "Soro gratuito quando indicado pela equipe de saúde.",
  },
];
export function TrustStrip(): React.JSX.Element {
  return (
    <Box sx={s.trust}>
      {items.map(({ icon: Icon, title, text }) => (
        <Box key={title} sx={s.trustItem}>
          <Icon size={40} strokeWidth={1.6} />
          <Box>
            <Typography component="h3">{title}</Typography>
            <Typography>{text}</Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
