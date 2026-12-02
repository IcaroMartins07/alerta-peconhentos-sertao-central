"use client";
import { useRef } from "react";
import { Button, Stack, Typography } from "@mui/material";
import { Camera, ImagePlus } from "lucide-react";
export function PhotoPicker({
  onSelect,
  disabled = false,
}: {
  onSelect: (file: File) => void;
  disabled?: boolean;
}): React.JSX.Element {
  const camera = useRef<HTMLInputElement>(null);
  const gallery = useRef<HTMLInputElement>(null);
  const change = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    if (file) onSelect(file);
    event.target.value = "";
  };
  return (
    <Stack spacing={1}>
      <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }} useFlexGap>
        <Button
          variant="contained"
          startIcon={<Camera size={18} />}
          disabled={disabled}
          onClick={() => camera.current?.click()}
        >
          Tirar foto
        </Button>
        <Button
          variant="outlined"
          startIcon={<ImagePlus size={18} />}
          disabled={disabled}
          onClick={() => gallery.current?.click()}
        >
          Escolher foto
        </Button>
      </Stack>
      <input
        ref={camera}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="environment"
        onChange={change}
        hidden
        aria-label="Fotografar animal"
      />
      <input
        ref={gallery}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={change}
        hidden
        aria-label="Escolher fotografia"
      />
      <Typography variant="caption">
        JPEG, PNG ou WebP, até 5 MB. Fotografe à distância; não tente capturar o
        animal.
      </Typography>
    </Stack>
  );
}
