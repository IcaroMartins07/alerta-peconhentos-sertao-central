"use client";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { ChevronRight } from "lucide-react";
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}): React.JSX.Element {
  return (
    <Box sx={{ mb: 4 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          fontSize: "0.85rem",
          color: "text.secondary",
          mb: 3,
        }}
      >
        <Link href="/">Início</Link>
        <ChevronRight size={14} />
        <span>{eyebrow}</span>
      </Box>
      <Typography
        sx={{
          fontSize: "0.75rem",
          letterSpacing: 1.8,
          textTransform: "uppercase",
          fontWeight: 850,
          color: "primary.main",
          mb: 1,
        }}
      >
        {eyebrow}
      </Typography>
      <Typography
        component="h1"
        variant="h2"
        sx={{ fontSize: { xs: "2rem", md: "2.7rem" }, mb: 1.5 }}
      >
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 730 }}>
        {description}
      </Typography>
    </Box>
  );
}
