import type { SxProps, Theme } from "@mui/material/styles";
import { shellStyles } from "@/components/AppShell/style";
export const unitsStyles = {
  main: shellStyles.main,
  content: { maxWidth: 820 },
} satisfies Record<string, SxProps<Theme>>;
