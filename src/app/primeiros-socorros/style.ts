import type { SxProps, Theme } from "@mui/material/styles";
import { shellStyles } from "@/components/AppShell/style";
export const aidStyles = {
  main: shellStyles.main,
  grid: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
    gap: 3,
    my: 4,
  },
  panel: {
    p: 3,
    border: "1px solid #dce7de",
    borderRadius: 3,
    "& h2": { fontSize: "1.35rem", mb: 2 },
    "& li": { color: "text.secondary", mb: 1.5, lineHeight: 1.65 },
    "& ul": { pl: 2.5, mb: 0 },
  },
} satisfies Record<string, SxProps<Theme>>;
