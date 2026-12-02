"use client";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { Worm, Bug, ChevronRight } from "lucide-react";
import { OfflineGuideOptions } from '@/components/OfflineGuideOptions';
import { animals } from "@/lib/guidance";
export function Explore(): React.JSX.Element {
  return (
    <Box component="section">
      <Typography variant="h2" sx={{ mb: 1 }}>
        Conhecer ajuda a prevenir
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Conheça os animais e saiba como evitar acidentes.
      </Typography>
      {animals.map((animal) => (
        <Box
          key={animal.id}
          component={Link}
          href={`/animais?tipo=${animal.id}`}
          sx={{
            display: "flex",
            gap: 2,
            alignItems: "center",
            textDecoration: "none",
            borderBottom: "1px solid #e1e9e3",
            py: 2,
            "&:hover": { color: "primary.main", bgcolor: "#fafcf9" },
          }}
        >
          <Box
            sx={{
              p: 1.4,
              borderRadius: 2,
              bgcolor: "#eef5ef",
              color: "primary.main",
            }}
          >
            {animal.id === "cobra" ? <Worm size={26} /> : <Bug size={26} />}
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography
              sx={{
                fontWeight: 850,
              }}
            >
              {animal.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Informação e cuidados
            </Typography>
          </Box>
          <ChevronRight size={20} />
        </Box>
      ))}
      <Box
        sx={{
          mt: 3,
          p: 2.5,
          borderRadius: 3,
          bgcolor: "#f7f8f1",
          border: "1px solid #e7e9d8",
        }}
      >
        <Typography
          sx={{
            fontWeight: 850,
          }}
        >
          Vai para um lugar sem internet?
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 0.5, mb: 1.5 }}
        >
          Salve as orientações no celular antes de sair.
        </Typography>
        <OfflineGuideOptions />
      </Box>
    </Box>
  );
}
