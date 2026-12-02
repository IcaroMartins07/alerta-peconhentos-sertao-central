"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box } from "@mui/material";
import { House, Camera, MessageCircle, Bug, Hospital } from "lucide-react";
const items = [
  { href: "/", label: "Início", icon: House },
  { href: "/foto", label: "Foto IA", icon: Camera },
  { href: "/duvidas", label: "Dúvidas", icon: MessageCircle },
  { href: "/animais", label: "Animais", icon: Bug },
  { href: "/unidades-de-saude", label: "Hospitais", icon: Hospital },
];
export function MobileNavigation(): React.JSX.Element {
  const path = usePathname();
  return (
    <Box
      component="nav"
      aria-label="Menu inferior"
      sx={{
        display: { xs: "grid", md: "none" },
        gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1400,
        bgcolor: "#fff",
        borderTop: "1px solid #dce7de",
        boxShadow: "0 -3px 16px #1c302709",
        pb: "env(safe-area-inset-bottom)",
      }}
    >
      {items.map(({ href, label, icon: Icon }) => (
        <Box
          key={href}
          component={Link}
          href={href}
          aria-current={path === href ? "page" : undefined}
          sx={{
            minWidth: 0,
            minHeight: 76,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 0.5,
            textDecoration: "none",
            color: path === href ? "primary.main" : "text.secondary",
            fontSize: { xs: "0.68rem", sm: "0.8rem" },
            fontWeight: 850,
            bgcolor: path === href ? "#f2f8f3" : "#fff",
          }}
        >
          <Icon size={23} aria-hidden="true" />
          {label}
        </Box>
      ))}
    </Box>
  );
}
