"use client";
import { useState } from "react";
import { Button, Typography, Paper, Stack } from "@mui/material";
import { Download, FileText, ExternalLink } from "lucide-react";
export function OfflineGuideOptions(): React.JSX.Element {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        variant="outlined"
        startIcon={<Download size={18} />}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={open ? "save-guide-options" : undefined}
        sx={{ bgcolor: "#fff" }}
      >
        Salvar guia
      </Button>
      {open && (
        <Paper
          id="save-guide-options"
          role="region"
          aria-labelledby="save-guide-title"
          elevation={12}
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpen(false);
          }}
          sx={{
            position: "fixed",
            top: { xs: 100, md: "25vh" },
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1350,
            width: 400,
            maxWidth: "calc(100vw - 32px)",
            maxHeight: "calc(100dvh - 200px)",
            overflowY: "auto",
            p: 3,
            borderRadius: 3,
            border: "1px solid #dce7df",
          }}
        >
          <Typography
            id="save-guide-title"
            variant="h6"
            sx={{ fontWeight: 850 }}
          >
            Leve as orientações com você
          </Typography>
          <Typography sx={{ my: 2 }} color="text.secondary">
            Abra o guia ou baixe o PDF antes de sair. Mapas precisam de
            internet; ligações precisam de sinal.
          </Typography>
          <Stack spacing={1.5}>
            <Button
              href="/guia-offline.html"
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              startIcon={<ExternalLink size={18} />}
              onClick={() => setOpen(false)}
            >
              Abrir guia para salvar
            </Button>
            <Button
              href="/guia-emergencia.pdf"
              download="alerta-peconhentos-guia.pdf"
              variant="contained"
              startIcon={<FileText size={18} />}
              onClick={() => setOpen(false)}
            >
              Salvar como PDF
            </Button>
            <Button onClick={() => setOpen(false)}>Fechar</Button>
          </Stack>
        </Paper>
      )}
    </>
  );
}
