"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { ShieldPlus, Menu, X, Phone } from "lucide-react";
import { shellStyles as s } from "./style";
const links = [
  ["/", "Início"],
  ["/animais", "Animais"],
  ["/foto", "Foto IA"],
  ["/duvidas", "Dúvidas"],
  ["/primeiros-socorros", "Primeiros socorros"],
  ["/unidades-de-saude", "Unidades de saúde"],
  ["/mapa", "Mapa"],
  ["/prevencao", "Prevenção"],
  ["/sobre", "Sobre"],
] as const;
export function Header(): React.JSX.Element {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <Box component="header" sx={s.header}>
      <Box sx={s.headerInner}>
        <Box component={Link} href="/" sx={s.brand}>
          <ShieldPlus size={48} color="#157347" strokeWidth={1.7} />
          <Box>
            <div className="brand-title">Alerta Peçonhentos</div>
            <div className="brand-sub">Sertão Central</div>
          </Box>
        </Box>
        <Box component="nav" aria-label="Navegação principal" sx={s.nav}>
          {links.map(([url, label]) => (
            <Link
              href={url}
              key={url}
              aria-current={path === url ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </Box>
        <Button
          href="tel:192"
          aria-label="Ligar SAMU 192"
          variant="contained"
          color="error"
          sx={{
            display: { xs: "inline-flex", md: "none" },
            borderRadius: "14px",
            minHeight: 48,
            minWidth: 104,
            gap: 1,
            px: 1.5,
            boxShadow: "0 3px 10px #bc19301c",
            flexShrink: 0,
          }}
        >
          <Phone size={20} aria-hidden="true" />
          <Box
            component="span"
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              lineHeight: 1.05,
            }}
          >
            <Box
              component="span"
              sx={{ fontSize: ".58rem", letterSpacing: 1, fontWeight: 800 }}
            >
              LIGAR SAMU
            </Box>
            <Box
              component="strong"
              sx={{ fontSize: "1.2rem", fontWeight: 900 }}
            >
              192
            </Box>
          </Box>
        </Button>
        <IconButton
          aria-label="Abrir menu"
          onClick={() => setOpen(true)}
          sx={{
            display: { xs: "none", md: "inline-flex", lg: "none" },
            color: "primary.main",
          }}
        >
          <Menu />
        </IconButton>
        <Drawer
          sx={{ display: "contents" }}
          anchor="right"
          variant="persistent"
          open={open}
          slotProps={{
            paper: {
              sx: {
                boxShadow: "-4px 0 24px #1c302720",
                maxWidth: "85vw",
                top: { xs: 80, md: 158 },
                height: {
                  xs: "calc(100dvh - 80px)",
                  md: "calc(100dvh - 158px)",
                },
              },
            },
          }}
        >
          <Box
            sx={{ width: 280, pt: 2, pb: 15 }}
            onKeyDown={(event) => {
              if (event.key === "Escape") setOpen(false);
            }}
          >
            <IconButton
              aria-label="Fechar menu"
              onClick={() => setOpen(false)}
              sx={{ ml: 2 }}
            >
              <X />
            </IconButton>
            <List aria-label="Navegação principal">
              {links.map(([url, label]) => (
                <ListItemButton
                  component={Link}
                  href={url}
                  key={url}
                  selected={path === url}
                  onClick={() => setOpen(false)}
                >
                  <ListItemText primary={label} />
                </ListItemButton>
              ))}
            </List>
          </Box>
        </Drawer>
      </Box>
    </Box>
  );
}
