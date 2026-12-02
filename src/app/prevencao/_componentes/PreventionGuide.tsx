"use client";
import { Box, Typography, Link, Button } from "@mui/material";
import { Footprints, House, Backpack, MapPin, Download } from "lucide-react";
import { sources } from "@/lib/sources";
import { preventionStyles as s } from "../style";
const guides = [
  {
    icon: Footprints,
    title: "Na roça e nas trilhas",
    items: [
      "Use botas, calças compridas e luvas ao mexer em mato, lenha e entulho.",
      "Não coloque a mão em buracos ou embaixo de pedras e troncos.",
      "Use uma lanterna quando caminhar à noite. Olhe o caminho antes de pisar.",
    ],
  },
  {
    icon: House,
    title: "Dentro e perto de casa",
    items: [
      "Sacuda e examine sapatos, roupas e toalhas antes de usar.",
      "Mantenha o quintal limpo e evite acumular entulho. Use proteção durante a limpeza.",
      "Vede frestas, mantenha o lixo fechado e evite baratas, que servem de alimento aos escorpiões.",
    ],
  },
  {
    icon: Backpack,
    title: "Em viagens e hospedagens",
    items: [
      "Examine calçados, roupas e o lugar de dormir antes de usar.",
      "Não mexa em animais encontrados no caminho ou na hospedagem.",
      "Antes de sair, salve o guia de primeiros socorros e veja os contatos de atendimento.",
    ],
  },
];
export function PreventionGuide(): React.JSX.Element {
  return (
    <>
      <Box sx={s.grid}>
        {guides.map(({ icon: Icon, title, items }) => (
          <Box key={title} sx={s.item}>
            <Icon size={40} strokeWidth={1.7} />
            <Typography
              component="h2"
              sx={{
                fontWeight: 850,
              }}
            >
              {title}
            </Typography>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Box>
        ))}
      </Box>
      <Box sx={s.visitor}>
        <MapPin size={35} />
        <Box>
          <Typography variant="h3" sx={{ mb: 1 }}>
            Romeiro ou visitante de Canindé?
          </Typography>
          <Typography color="text.secondary">
            Anote o endereço da hospedagem e um ponto de referência. Se houver
            picada, peça ajuda imediatamente e informe ao SAMU onde você está.
            Não atrase a ida ao hospital para identificar o animal.
          </Typography>
          <Button
            href="/guia-offline.html"
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            startIcon={<Download size={18} />}
            sx={{ mt: 2, bgcolor: "#fff" }}
          >
            Salvar guia para a viagem
          </Button>
        </Box>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
        Fontes:{" "}
        <Link
          href={sources.escorpiao}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ministério da Saúde
        </Link>{" "}
        e{" "}
        <Link href={sources.firstAid} target="_blank" rel="noopener noreferrer">
          Secretaria da Saúde do Paraná
        </Link>
        . Orientações para viagem adaptadas dessas medidas de prevenção.
      </Typography>
    </>
  );
}
