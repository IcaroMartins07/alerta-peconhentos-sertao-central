import type { SxProps, Theme } from "@mui/material/styles";
import { shellStyles } from "@/components/AppShell/style";
export const aboutStyles = {
  main: shellStyles.main,
  grid: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
    gap: { xs: 4, md: 6 },
  },
  panel: {
    "& h2": { fontSize: "1.4rem", mb: 2, fontWeight: 850 },
    "& p": { color: "text.secondary", mb: 2 },
  },
  sources: {
    "& a": {
      display: "block",
      py: 1.5,
      borderBottom: "1px solid #e1e9e3",
      fontSize: "0.9rem",
      lineHeight: 1.5,
    },
  },
  municipalities: {
    borderTop: "1px solid #e1e9e3",
    pt: 4,
    mt: 5,
    "& h2": { mb: 2 },
    "& ul": {
      columns: { xs: 2, md: 3 },
      pl: 2,
      "& li": {
        mb: 1,
        breakInside: "avoid",
        fontSize: "0.9rem",
        color: "text.secondary",
      },
    },
  },
} satisfies Record<string, SxProps<Theme>>;
