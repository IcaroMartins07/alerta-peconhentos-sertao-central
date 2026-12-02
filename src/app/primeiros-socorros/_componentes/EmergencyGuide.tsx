"use client";
import { Box, Typography, Button, Alert, Link } from "@mui/material";
import { Phone, Ban, Download } from "lucide-react";
import { FirstAidSteps } from "@/components/FirstAidSteps";
import { Faq } from "@/components/Faq";
import { sources, CIATOX_PHONE } from "@/lib/sources";
import { aidStyles as s } from "../style";
export function EmergencyGuide(): React.JSX.Element {
  return (
    <>
      <FirstAidSteps />
      <Box sx={s.grid}>
        <Box sx={s.panel}>
          <Typography
            component="h2"
            sx={{
              fontWeight: 850,
            }}
          >
            Enquanto a ajuda chega
          </Typography>
          <ul>
            <li>
              Peça ajuda e evite esforço. Não vá dirigindo sozinho após o
              acidente.
            </li>
            <li>
              Retire anéis, pulseiras e itens apertados perto da picada, se
              conseguir sem esforço.
            </li>
            <li>
              Anote o horário do acidente. Informe o animal, se souber, e os
              sintomas à equipe.
            </li>
            <li>
              Diga ao SAMU o nome da comunidade, a estrada e um ponto de
              referência.
            </li>
          </ul>
          <Button
            href="tel:192"
            variant="contained"
            startIcon={<Phone size={18} />}
            sx={{ mt: 2 }}
          >
            Pedir ajuda · SAMU 192
          </Button>
        </Box>
        <Box sx={{ ...s.panel, bgcolor: "#fff8f7", borderColor: "#efd5d2" }}>
          <Typography
            component="h2"
            sx={{
              ...{
                display: "flex",
                alignItems: "center",
                gap: 1,
                color: "#a5222d",
              },
              fontWeight: 850,
            }}
          >
            <Ban size={24} />O que nunca fazer
          </Typography>
          <ul>
            <li>Não amarre nem faça torniquete ou garrote.</li>
            <li>Não corte, fure, queime, esprema ou sugue a ferida.</li>
            <li>
              Não passe café, folhas, terra, álcool ou outras receitas caseiras.
            </li>
            <li>Não beba álcool e não tome remédios por conta própria.</li>
            <li>
              Não capture o animal e não espere os sintomas para buscar
              atendimento.
            </li>
          </ul>
        </Box>
      </Box>
      <Alert severity="error" sx={{ mb: 3 }}>
        Dificuldade para respirar, desmaio, convulsão ou vômitos repetidos?
        Ligue 192 imediatamente. Mesmo sem esses sinais, vá ao hospital após a
        picada.
      </Alert>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Orientações baseadas na{" "}
        <Link href={sources.firstAid} target="_blank" rel="noopener noreferrer">
          Secretaria da Saúde do Paraná
        </Link>{" "}
        e no{" "}
        <Link href={sources.general} target="_blank" rel="noopener noreferrer">
          Ministério da Saúde
        </Link>
        . Dúvidas sobre intoxicação:{" "}
        <Link href={`tel:${CIATOX_PHONE}`}>CIATox Ceará · (85) 3255-5050</Link>.
      </Typography>
      <Button
        href="/guia-offline.html"
        target="_blank"
        rel="noopener noreferrer"
        variant="outlined"
        startIcon={<Download size={18} />}
        sx={{ mb: 5 }}
      >
        Abrir guia offline
      </Button>
      <Faq />
    </>
  );
}
