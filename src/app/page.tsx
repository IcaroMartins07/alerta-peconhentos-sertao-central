"use client";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { Hero } from "./_componentes/Hero";
import { MobileActions } from "./_componentes/MobileActions";
import { TrustStrip } from "./_componentes/TrustStrip";
import { Explore } from "./_componentes/Explore";
import { FirstAidSteps } from "@/components/FirstAidSteps";
import { HospitalFinder } from "@/components/HospitalFinder";
import { Faq } from "@/components/Faq";
import { homeStyles as s } from "./style";
export default function HomePage(): React.JSX.Element {
  return (
    <Box component="main" id="conteudo" sx={s.main}>
      <Box sx={s.top}>
        <Box>
          <Hero />
          <MobileActions />
          <Box sx={s.stepsHeader}>
            <Typography component="h2">O que fazer agora</Typography>
            <Link href="/primeiros-socorros">Ver todas as orientações →</Link>
          </Box>
          <FirstAidSteps />
        </Box>
        <HospitalFinder />
      </Box>
      <TrustStrip />
      <Box sx={s.bottom}>
        <Explore />
        <Faq />
      </Box>
    </Box>
  );
}
