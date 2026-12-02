"use client";
import { usePathname, useRouter } from "next/navigation";
import {
  Box,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { Bot, Expand, X } from "lucide-react";
import { useAssistant } from "./AssistantProvider";
import { ChatPanel } from "./ChatPanel";
export function AssistantShell(): React.JSX.Element | null {
  const assistant = useAssistant();
  const pathname = usePathname();
  const router = useRouter();
  const mobile = useMediaQuery("(max-width:899px)");
  if (pathname === "/duvidas") return null;
  return (
    <>
      <IconButton
        aria-label="Abrir assistente de dúvidas sobre animais"
        onClick={() => {
          if (mobile) router.push("/duvidas");
          else assistant.openDrawer();
        }}
        sx={{
          position: "fixed",
          left: 16,
          bottom: { xs: "calc(92px + env(safe-area-inset-bottom))", md: 24 },
          zIndex: 1200,
          width: 52,
          height: 52,
          borderRadius: 3,
          bgcolor: "primary.main",
          color: "white",
          boxShadow: "0 5px 20px #163a2829",
          "&:hover": { bgcolor: "primary.dark" },
        }}
      >
        <Bot size={28} />
      </IconButton>
      {assistant.drawerOpen && !mobile && (
        <Box
          component="aside"
          aria-label="Assistente de animais"
          sx={{
            position: "fixed",
            top: 58,
            bottom: 0,
            right: 0,
            width: 460,
            maxWidth: "100vw",
            zIndex: 1300,
            bgcolor: "white",
            borderLeft: "1px solid #d9e4dd",
            boxShadow: "-8px 0 32px #163a281a",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              p: 2,
              borderBottom: "1px solid #e5ece7",
            }}
          >
            <Bot size={22} />
            <Typography sx={{ flex: 1, ml: 1, fontWeight: 800 }}>
              Dúvidas sobre animais
            </Typography>
            <IconButton
              aria-label="Abrir conversa em página"
              onClick={() => {
                assistant.closeDrawer();
                router.push("/duvidas");
              }}
            >
              <Expand size={20} />
            </IconButton>
            <IconButton
              aria-label="Minimizar conversa"
              onClick={assistant.closeDrawer}
            >
              <X size={20} />
            </IconButton>
          </Stack>
          <Box sx={{ p: 2, flex: 1, minHeight: 0, overflow: "hidden" }}>
            <ChatPanel />
          </Box>
        </Box>
      )}
    </>
  );
}
