"use client";
import { Box, Typography } from "@mui/material";
import { Footprints, HandHeart, Ban, Ambulance } from "lucide-react";
import { firstAidSteps } from "@/lib/guidance";
import { stepStyles as s } from "./style";
const icons = [Footprints, HandHeart, Ban, Ambulance];
export function FirstAidSteps(): React.JSX.Element {
  return (
    <Box
      component="ol"
      aria-label="Quatro passos após uma picada"
      sx={{ ...s.grid, listStyle: "none", p: 0, m: 0 }}
    >
      {firstAidSteps.map((step, index) => {
        const Icon = icons[index];
        return (
          <Box component="li" key={step.title} sx={s.card}>
            <Box sx={s.icons}>
              <Box sx={s.number}>{index + 1}</Box>
              <Icon size={32} strokeWidth={1.8} aria-hidden="true" />
            </Box>
            <Typography component="h3" sx={s.title}>
              {step.title}
            </Typography>
            <Typography sx={s.text}>{step.text}</Typography>
          </Box>
        );
      })}
    </Box>
  );
}
