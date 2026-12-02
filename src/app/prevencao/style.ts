import type { SxProps, Theme } from "@mui/material/styles";
import { shellStyles } from "@/components/AppShell/style";
export const preventionStyles = {
  main: shellStyles.main,
  grid: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
    gap: 2.5,
  },
  item: {
    border: "1px solid #dce7de",
    borderRadius: 3,
    p: 3,
    "& h2": { fontSize: "1.35rem", my: 2 },
    "& svg": { color: "primary.main" },
    "& li": { color: "text.secondary", mb: 1.7, lineHeight: 1.6 },
    "& ul": { pl: 2.5 },
  },
  visitor: {
    flexDirection: { xs: "column", sm: "row" },
    mt: 4,
    p: { xs: 3, md: 4 },
    borderRadius: 3,
    bgcolor: "#fbf8ed",
    border: "1px solid #e9e0c2",
    display: "flex",
    gap: 3,
    alignItems: "flex-start",
    "& svg": { flexShrink: 0, color: "#947119" },
  },
} satisfies Record<string, SxProps<Theme>>;
