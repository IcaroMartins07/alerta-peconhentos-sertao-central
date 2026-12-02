"use client";
import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { WifiOff } from "lucide-react";
export function OfflineRegistration(): React.JSX.Element | null {
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    const check = (): void => setOffline(!navigator.onLine);
    check();
    window.addEventListener("online", check);
    window.addEventListener("offline", check);
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    return () => {
      window.removeEventListener("online", check);
      window.removeEventListener("offline", check);
    };
  }, []);
  if (!offline) return null;
  return (
    <Box
      role="status"
      sx={{
        position: "fixed",
        top: { xs: 80, md: 58 },
        left: 0,
        right: 0,
        bgcolor: "#fff0c9",
        p: 1,
        zIndex: 1300,
        display: "flex",
        gap: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <WifiOff size={16} />
      <Typography variant="body2">
        Sem internet. <a href="/guia-offline.html">Abrir guia salvo</a>. Rotas
        indisponíveis.
      </Typography>
    </Box>
  );
}
