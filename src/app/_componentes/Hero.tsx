"use client";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { MapPin, Worm, Bug } from "lucide-react";
import { homeStyles as s } from "../style";
export function Hero(): React.JSX.Element {
  return (
    <Box sx={s.hero}>
      <Box sx={s.eyebrow}>
        <MapPin size={17} fill="#eac24a" /> SERTÃO CENTRAL{" "}
        <span aria-hidden="true">·</span> 21 MUNICÍPIOS
      </Box>
      <Typography component="h1" sx={s.headline}>
        Picada ou ferroada?
        <br />
        Saiba <span>o que fazer.</span>
      </Typography>
      <Typography sx={s.description}>
        Informação rápida para agir com segurança e encontrar atendimento na sua
        região.
      </Typography>
      <Box sx={s.visual} aria-hidden="true">
        <Box sx={{ ...s.symbol, top: 12, left: 35 }}>
          <Worm size={30} />
        </Box>
        <Box sx={{ ...s.symbol, top: -24, left: 117, width: 46, height: 46 }}>
          <Bug size={28} />
        </Box>
        <Box sx={{ ...s.symbol, top: 18, left: 192, width: 42, height: 42 }}>
          <Bug size={25} />
        </Box>
        <Image
          src="/images/mao.webp"
          width={900}
          height={600}
          alt=""
          priority
        />
      </Box>
    </Box>
  );
}
