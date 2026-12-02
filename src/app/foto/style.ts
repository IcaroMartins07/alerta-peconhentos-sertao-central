import type { SxProps, Theme } from "@mui/material";
export const photoAreaStyle: SxProps<Theme> = {
  maxWidth: 900,
  mx: "auto",
  py: { xs: 3, md: 5 },
};
export const photoPreviewStyle: SxProps<Theme> = {
  width: "100%",
  maxHeight: 360,
  objectFit: "contain",
  bgcolor: "#f5f7f6",
  borderRadius: 3,
};
