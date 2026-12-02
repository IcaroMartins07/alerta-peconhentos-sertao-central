"use client";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { Bot, LogOut, Trash2, X } from "lucide-react";
import { useAssistant } from "./AssistantProvider";
import { AnalysisResult } from "./AnalysisResult";
import { ChatComposer } from "./ChatComposer";
import { chatStyles as s } from "./style";

const suggestedQuestions = [
  "Fui picado por uma cobra. O que fazer?",
  "Quais são os sintomas de uma picada de escorpião?",
  "Como evitar escorpiões dentro de casa?",
  "Picada de aranha: o que fazer?",
  "Qual o hospital mais próximo de mim?",
];

export function ChatPanel(): React.JSX.Element {
  const assistant = useAssistant();
  const { activate, messages, current } = assistant;
  const [draft, setDraft] = useState("");
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    activate();
  }, [activate]);
  useEffect(() => {
    const element = log.current;
    if (element)
      element.scrollTo({
        top: messages.length ? element.scrollHeight : 0,
        behavior: messages.length ? "smooth" : "instant",
      });
  }, [messages.length, current]);
  return (
    <Box sx={s.root}>
      <Typography component="p" sx={s.safety}>
        <strong>Foi picado?</strong> Vá ao hospital e ligue 192. Não espere pelo
        chat.
      </Typography>
      <Stack
        direction="row"
        sx={{ alignItems: "center", minHeight: 36, gap: 1 }}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", fontSize: ".72rem" }}
          >
            {assistant.mode === "ai"
              ? "IA com guia local · sem pesquisa web em tempo real"
              : "Guia local · IA não conectada"}
          </Typography>
          {assistant.quotas && (
            <Typography
              variant="caption"
              sx={{
                display: "block",
                color: "text.secondary",
                fontSize: ".68rem",
              }}
            >
              {assistant.quotas.textRemaining} perguntas ·{" "}
              {assistant.quotas.photoRemaining} fotos restantes hoje
            </Typography>
          )}
        </Box>
        <Tooltip title="Limpar conversa">
          <IconButton
            aria-label="Limpar conversa"
            onClick={assistant.clear}
            size="small"
          >
            <Trash2 size={17} />
          </IconButton>
        </Tooltip>
        <Tooltip title="Encerrar e liberar esta aba">
          <IconButton
            aria-label="Encerrar e liberar esta aba"
            onClick={assistant.deactivate}
            size="small"
          >
            <LogOut size={17} />
          </IconButton>
        </Tooltip>
      </Stack>
      <Box
        ref={log}
        role="log"
        aria-live="polite"
        aria-label="Conversa sobre animais"
        sx={s.log}
      >
        {assistant.lock !== "ready" && (
          <Alert
            severity={assistant.lock === "checking" ? "info" : "warning"}
            sx={{ py: 0, fontSize: ".8rem", mb: 1 }}
            action={
              <Button size="small" onClick={assistant.retry}>
                Tentar
              </Button>
            }
          >
            {assistant.lockMessage ||
              (assistant.active
                ? "Abrindo o assistente…"
                : "Toque em Tentar para abrir o assistente.")}
          </Alert>
        )}
        {!messages.length && (
          <Box sx={s.empty}>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: "1.35rem", md: "1.65rem" },
                fontWeight: 750,
                letterSpacing: "-.7px",
                lineHeight: 1.2,
              }}
            >
              O que você quer saber?
            </Typography>
            <Typography sx={s.suggestionHint}>
              Toque em uma pergunta para começar.
            </Typography>
            <Stack
              component="nav"
              aria-label="Perguntas prontas"
              spacing={1.25}
              sx={s.suggestions}
            >
              {suggestedQuestions.map((question) => (
                <Button
                  key={question}
                  variant="outlined"
                  disabled={assistant.lock !== "ready"}
                  onClick={() => assistant.submit(question)}
                  sx={s.suggestion}
                >
                  {question}
                </Button>
              ))}
            </Stack>
          </Box>
        )}
        {messages.map((message) => (
          <Box
            key={message.id}
            sx={message.role === "user" ? s.user : s.answer}
          >
            {message.role === "assistant" && (
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center", mb: 1.5, color: "primary.main" }}
              >
                <Bot size={19} />
                <Typography variant="caption" sx={{ fontWeight: 800 }}>
                  Assistente
                </Typography>
              </Stack>
            )}
            {message.imageUrl && (
              <Box
                component="img"
                src={message.imageUrl}
                alt="Foto enviada para análise"
                sx={{
                  maxWidth: "100%",
                  maxHeight: 180,
                  display: "block",
                  mb: 1,
                  borderRadius: 2,
                }}
              />
            )}
            {message.reply ? (
              <AnalysisResult reply={message.reply} />
            ) : (
              <Typography sx={{ whiteSpace: "pre-wrap", fontSize: ".95rem" }}>
                {message.text}
              </Typography>
            )}
            {["queued", "running", "cancelled"].includes(
              message.status || "",
            ) && (
              <Typography variant="caption" color="text.secondary">
                {message.status === "queued"
                  ? "Na fila"
                  : message.status === "running"
                    ? "Consultando…"
                    : "Interrompida"}
              </Typography>
            )}
          </Box>
        ))}
      </Box>
      {current && (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <CircularProgress size={12} />
          <Typography variant="caption" color="text.secondary">
            Consultando… você pode enviar outra mensagem ou orientar.
          </Typography>
        </Stack>
      )}
      {assistant.queue.length > 0 && (
        <Box
          aria-label="Fila de mensagens"
          sx={{ maxHeight: 80, overflowY: "auto" }}
        >
          <Typography variant="caption">
            Na fila · {assistant.queue.length}/5
          </Typography>
          {assistant.queue.map((job, index) => (
            <Stack
              key={job.id}
              direction="row"
              sx={{ alignItems: "center", gap: 1 }}
            >
              <Typography
                noWrap
                variant="caption"
                sx={{ flex: 1, minWidth: 0 }}
              >
                {index + 1}. {job.text}
              </Typography>
              <IconButton
                size="small"
                aria-label="Remover da fila"
                onClick={() => assistant.removeQueued(job.id)}
              >
                <X size={14} />
              </IconButton>
            </Stack>
          ))}
        </Box>
      )}
      <ChatComposer draft={draft} onDraftChange={setDraft} />
    </Box>
  );
}
