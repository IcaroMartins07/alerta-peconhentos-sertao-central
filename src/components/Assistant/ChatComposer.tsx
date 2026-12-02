"use client";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  IconButton,
  InputBase,
  Link,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { ArrowUp, Camera, Plus, Square, X } from "lucide-react";
import { useAssistant } from "./AssistantProvider";
import { chatStyles as s } from "./style";
export function ChatComposer({
  draft,
  onDraftChange,
}: {
  draft: string;
  onDraftChange: (value: string) => void;
}): React.JSX.Element {
  const assistant = useAssistant();
  const gallery = useRef<HTMLInputElement>(null);
  const camera = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<File>();
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );
  const ready = assistant.lock === "ready";
  const canSend =
    ready && (!!draft.trim() || !!photo) && assistant.queue.length < 5;
  const remove = (): void => {
    setPhoto(undefined);
    setPreview("");
  };
  const select = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (
      file.size > 5 * 1024 * 1024 ||
      !["image/jpeg", "image/png", "image/webp"].includes(file.type)
    ) {
      setError("Use uma foto JPEG, PNG ou WebP de até 5 MB.");
      return;
    }
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
    setError("");
  };
  const send = (): void => {
    if (!canSend) return;
    if (assistant.submit(draft, photo)) {
      onDraftChange("");
      remove();
      setError("");
    } else setError("Aguarde a abertura do assistente ou uma vaga na fila.");
  };
  return (
    <Box sx={{ flexShrink: 0 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 1 }}>
          {error}
        </Alert>
      )}
      <Box
        component="form"
        aria-label="Enviar dúvida"
        onSubmit={(event) => {
          event.preventDefault();
          send();
        }}
        sx={s.composer}
      >
        {photo && (
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", mb: 1, maxWidth: "100%" }}
          >
            <Box
              component="img"
              src={preview}
              alt="Fotografia anexada, antes do envio"
              sx={{
                width: 52,
                height: 52,
                borderRadius: 2,
                objectFit: "cover",
              }}
            />
            <Typography variant="caption" noWrap sx={{ flex: 1, minWidth: 0 }}>
              {photo.name}
            </Typography>
            <IconButton aria-label="Remover foto" onClick={remove}>
              <X size={17} />
            </IconButton>
          </Stack>
        )}
        <InputBase
          fullWidth
          multiline
          minRows={1}
          maxRows={4}
          placeholder="Pergunte sobre os animais…"
          value={draft}
          disabled={!ready}
          inputProps={{
            "aria-label": "Sua dúvida sobre animais",
            maxLength: 2000,
          }}
          onChange={(event) => onDraftChange(event.target.value)}
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault();
              send();
            }
          }}
          sx={{
            px: 1,
            py: 0.5,
            "& textarea": { fontSize: "1rem", lineHeight: 1.5 },
          }}
        />
        <Box sx={s.toolbar}>
          <Tooltip title="Anexar foto">
            <span>
              <IconButton
                aria-label="Anexar foto"
                disabled={!ready}
                onClick={() => gallery.current?.click()}
                sx={{ width: 44, height: 44 }}
              >
                <Plus size={23} />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title="Tirar foto">
            <span>
              <IconButton
                aria-label="Tirar foto com a câmera"
                disabled={!ready}
                onClick={() => camera.current?.click()}
                sx={{ width: 44, height: 44 }}
              >
                <Camera size={21} />
              </IconButton>
            </span>
          </Tooltip>
          <Box sx={{ flex: 1 }} />
          {assistant.current && (
            <>
              <Button
                size="small"
                disabled={
                  !draft.trim() || assistant.queue.length >= 5 || !!photo
                }
                onClick={() => {
                  void assistant.steer(draft);
                  onDraftChange("");
                }}
                sx={{ fontSize: ".76rem", minWidth: 0 }}
              >
                Orientar
              </Button>
              <IconButton
                aria-label="Parar resposta"
                onClick={assistant.stop}
                sx={{ width: 44, height: 44 }}
              >
                <Square size={18} fill="currentColor" />
              </IconButton>
            </>
          )}
          <IconButton
            type="submit"
            aria-label={assistant.current ? "Colocar na fila" : "Enviar"}
            disabled={!canSend}
            sx={{
              width: 44,
              height: 44,
              bgcolor: "primary.main",
              color: "#fff",
              "&:hover": { bgcolor: "primary.dark" },
              "&.Mui-disabled": { bgcolor: "#e3e8e5", color: "#9ca9a1" },
            }}
          >
            <ArrowUp size={22} />
          </IconButton>
        </Box>
        <input
          ref={gallery}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          aria-label="Escolher fotografia"
          hidden
          onChange={select}
        />
        <input
          ref={camera}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          capture="environment"
          aria-label="Fotografar animal"
          hidden
          onChange={select}
        />
      </Box>
      <Typography
        variant="caption"
        sx={{
          display: "block",
          textAlign: "center",
          color: "text.secondary",
          mt: 1,
          fontSize: ".68rem",
        }}
      >
        {assistant.mode === "ai" ? (
          <>
            Com IA ativa, o conteúdo é enviado ao Google e pode ser usado para
            melhorar produtos no plano gratuito.{" "}
            <Link href="/sobre" target="_blank" rel="noopener noreferrer">
              Privacidade
            </Link>
          </>
        ) : (
          "Apenas fotos até 5 MB. Não envie dados pessoais. Fotografe à distância."
        )}
      </Typography>
    </Box>
  );
}
