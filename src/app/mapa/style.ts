import type { SxProps, Theme } from "@mui/material/styles";
import { shellStyles } from "@/components/AppShell/style";
export const mapStyles = {
  main: shellStyles.main,
  grid: {
    "& > *": { minWidth: 0 },
    display: "grid",
    gridTemplateColumns: { xs: "1fr", md: "0.8fr 1.2fr" },
    gap: 3,
    alignItems: "start",
  },
  map: {
    borderRadius: 3,
    overflow: "hidden",
    border: "1px solid #dce7de",
    "& iframe": {
      display: "block",
      border: 0,
      width: "100%",
      height: { xs: 330, md: 480 },
    },
  },
  heading: { bgcolor: "#f7faf6", p: 2.5, borderBottom: "1px solid #dce7de" },
} satisfies Record<string, SxProps<Theme>>;
