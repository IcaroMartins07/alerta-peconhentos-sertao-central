"use client";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { ShieldCheck } from "lucide-react";
import { shellStyles as s } from "./style";
import { usePathname } from "next/navigation";
export function Footer(): React.JSX.Element | null {
  const pathname = usePathname();
  if (pathname === "/duvidas") return null;
  return (
    <Box component="footer" sx={s.footer}>
      <Box>
        <Box>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 850,
            }}
          >
            Alerta Peçonhentos Sertão Central
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Projeto Ceará Científico · Informação para cuidar da nossa gente.
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            gap: 1,
            alignItems: "center",
            color: "primary.main",
          }}
        >
          <ShieldCheck size={18} />
          <Typography variant="body2" component={Link} href="/sobre">
            Fontes oficiais e transparência
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
