"use client";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { lightTheme } from "@/global/theme";
import type { ReactNode } from "react";
import { AssistantProvider } from "./Assistant/AssistantProvider";
export function Providers({
  children,
}: {
  children: ReactNode;
}): React.JSX.Element {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={lightTheme}>
        <CssBaseline />
        <AssistantProvider>{children}</AssistantProvider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
