"use client";
import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Container,
  FormControlLabel,
  Stack,
  Typography,
} from "@mui/material";
import type { AssistantReply } from "@/schemas/assistant";
import { useAssistant } from "@/components/Assistant/AssistantProvider";
import { PhotoPicker } from "@/components/Assistant/PhotoPicker";
import { AnalysisResult } from "@/components/Assistant/AnalysisResult";
import { photoAreaStyle, photoPreviewStyle } from "../style";
export function PhotoArea(): React.JSX.Element {
  const assistant = useAssistant();
  const { activate } = assistant;
  const [file, setFile] = useState<File>();
  const [preview, setPreview] = useState("");
  const [detail, setDetail] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reply, setReply] = useState<AssistantReply>();
  useEffect(() => {
    activate();
  }, [activate]);
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);
  const select = (photo: File): void => {
    if (
      photo.size > 5 * 1024 * 1024 ||
      !["image/jpeg", "image/png", "image/webp"].includes(photo.type)
    ) {
      setError("Escolha uma fotografia JPEG, PNG ou WebP de até 5 MB.");
      return;
    }
    setFile(photo);
    setPreview(URL.createObjectURL(photo));
    setReply(undefined);
    setError("");
  };
  const analyze = async (): Promise<void> => {
    if (!file) return;
    setBusy(true);
    setError("");
    setReply(undefined);
    try {
      setReply(await assistant.analyzePhoto(file, detail));
    } catch (cause: unknown) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Não foi possível analisar a foto.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <Container component="main" id="conteudo" sx={photoAreaStyle}>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h1" sx={{ fontSize: { xs: 30, md: 42 } }}>
            Conheça o animal por foto
          </Typography>
          <Typography sx={{ mt: 1 }}>
            Observe o grupo do animal e suas características, com orientações do
            guia. Sem pesquisa web em tempo real; a análise não indica a espécie.
          </Typography>
        </Box>
        <Alert severity="warning">
          Após uma picada, vá ao hospital imediatamente. A foto não confirma
          segurança nem substitui o atendimento. Não se aproxime do animal.
        </Alert>
        {assistant.lock !== "ready" && (
          <Alert
            severity="info"
            action={<Button onClick={assistant.retry}>Tentar</Button>}
          >
            {assistant.lockMessage || "Abrindo o assistente…"}
          </Alert>
        )}
        {assistant.lock === "ready" && assistant.mode === "guide" && (
          <Alert severity="info">
            A análise de fotos está indisponível no momento. Você pode consultar
            as orientações e o guia de dúvidas.
          </Alert>
        )}
        <PhotoPicker onSelect={select} disabled={busy} />
        {file && (
          <>
            <Box
              component="img"
              src={preview}
              alt="Fotografia selecionada para análise"
              sx={photoPreviewStyle}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={detail}
                  onChange={(event) => setDetail(event.target.checked)}
                />
              }
              label="Preservar mais detalhes na imagem (usa mais dados)"
            />
            <Button
              variant="contained"
              size="large"
              disabled={busy || assistant.lock !== "ready"}
              onClick={() => {
                void analyze();
              }}
            >
              {busy ? (
                <>
                  <CircularProgress size={18} color="inherit" sx={{ mr: 1 }} />
                  Aguardando análise…
                </>
              ) : (
                "Analisar fotografia"
              )}
            </Button>
            {busy && (
              <Button onClick={assistant.stop}>Interromper análise</Button>
            )}
          </>
        )}
        <Typography variant="caption">
          A foto é enviada apenas ao clicar em analisar. O servidor remove os
          metadados e reduz a imagem. Quando a IA está ativa, a imagem é enviada
          ao Google; no plano gratuito, o provedor pode usar o conteúdo para
          melhorar os produtos. Não envie pessoas nem informações pessoais.
        </Typography>
        {error && <Alert severity="error">{error}</Alert>}
        {reply && (
          <Box
            sx={{
              p: { xs: 2, md: 3 },
              border: "1px solid #dce7df",
              borderRadius: 3,
            }}
          >
            <AnalysisResult reply={reply} />
          </Box>
        )}
      </Stack>
    </Container>
  );
}
