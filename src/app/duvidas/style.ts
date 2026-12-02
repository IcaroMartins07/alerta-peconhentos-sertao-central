import type { SxProps, Theme } from "@mui/material";
export const chatAreaStyle: SxProps<Theme> = {
  position: "fixed",
  top: { xs: 80, md: 158 },
  bottom: { xs: "calc(76px + env(safe-area-inset-bottom))", md: 0 },
  left: 0,
  right: 0,
  maxWidth: 920,
  mx: "auto",
  px: { xs: 2, md: 4 },
  pt: { xs: 1.5, md: 2 },
  pb: 1.5,
  display: "flex",
  flexDirection: "column",
  bgcolor: "#fff",
  zIndex: 1,
};
