import { z } from "zod";
export const sourceSchema = z.object({
  title: z.string().max(200),
  url: z.string().url().max(2000),
});
export const animalAnalysisSchema = z
  .object({
    tipoResposta: z.enum(["animal", "objeto", "inconclusivo"]),
    nomePopular: z.string().max(150).nullable(),
    nomeCientifico: z.string().max(150).nullable(),
    grupo: z.string().max(150).nullable(),
    identificacao: z.enum(["provavel", "inconclusiva", "nao_aplicavel"]),
    risco: z.enum([
      "potencialmente_peconhento",
      "venenoso",
      "sem_indicios",
      "indeterminado",
      "nao_aplicavel",
    ]),
    descricao: z.string().max(1800),
    caracteristicas: z.array(z.string().max(350)).max(8),
    habitat: z.string().max(800).nullable(),
    alimentacao: z.string().max(800).nullable(),
    comportamento: z.string().max(800).nullable(),
    orientacoes: z.array(z.string().max(400)).max(8),
    resposta: z.string().min(1).max(5000),
  })
  .strict();
export const chatModelSchema = z
  .object({ dentroDoTema: z.boolean(), resposta: z.string().min(1).max(6000) })
  .strict();
export const chatRequestSchema = z
  .object({
    tabId: z.string().uuid(),
    jobId: z.string().uuid(),
    message: z.string().trim().min(1).max(2000),
    history: z
      .array(
        z
          .object({
            role: z.enum(["user", "assistant"]),
            text: z.string().max(6000),
          })
          .strict(),
      )
      .max(12),
  })
  .strict();
export const sessionRequestSchema = z
  .object({
    action: z.enum(["acquire", "release", "cancel"]),
    tabId: z.string().uuid(),
    jobId: z.string().uuid().optional(),
  })
  .strict();
export const quotasSchema = z.object({
  textRemaining: z.number().int().nonnegative(),
  photoRemaining: z.number().int().nonnegative(),
});
export const assistantReplySchema = z.object({
  mode: z.enum(["guide", "ai"]),
  text: z.string(),
  sources: z.array(sourceSchema).max(8),
  analysis: animalAnalysisSchema.optional(),
  quotas: quotasSchema.optional(),
  cached: z.boolean().optional(),
});
export type AnimalAnalysis = z.infer<typeof animalAnalysisSchema>;
export type AssistantReply = z.infer<typeof assistantReplySchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;
export type Quotas = z.infer<typeof quotasSchema>;
export type SourceReference = z.infer<typeof sourceSchema>;
