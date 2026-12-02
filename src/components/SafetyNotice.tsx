"use client";
import { Alert, Link } from "@mui/material";
export function SafetyNotice(): React.JSX.Element {
  return (
    <Alert
      severity="warning"
      sx={{
        my: 3,
        bgcolor: "#fff8e7",
        color: "#594815",
        alignItems: "center",
        border: "1px solid #efdfa7",
        "& a": { fontWeight: 850 },
      }}
    >
      Houve picada ou ferroada? Vá ao hospital imediatamente, mesmo sem
      sintomas. Para pedir ajuda,{" "}
      <Link href="tel:192" color="inherit">
        ligue SAMU 192
      </Link>
      .
    </Alert>
  );
}
