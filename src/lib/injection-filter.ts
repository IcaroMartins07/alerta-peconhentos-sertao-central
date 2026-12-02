// Defesa contra prompt injection na entrada (mensagem, pergunta da foto e
// histórico, que o cliente pode forjar) e contra vazamento na saída.

// Normaliza para dificultar ofuscação: acentos, caixa, caracteres invisíveis
// e homóglifos comuns (1gn0re, ign@re).
export function canonicalInput(text: string): string {
  return text
    .normalize("NFKC")
    .replace(/[​-‏⁠﻿­]/g, "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/0/g, "o")
    .replace(/[1!|]/g, "i")
    .replace(/3/g, "e")
    .replace(/[4@]/g, "a")
    .replace(/[5$]/g, "s")
    .replace(/\s+/g, " ");
}

// "i g n o r e" / "i.g.n.o.r.e" viram "ignore".
function collapseSpelled(text: string): string {
  return text.replace(/\b(?:[a-z][\s._-]){3,}[a-z]\b/g, (m) =>
    m.replace(/[\s._-]/g, ""),
  );
}

const INJECTION: RegExp[] = [
  /```|<\s*(script|iframe|svg|html|img|style)|javascript\s*:|\beval\s*\(|\bexec\s*\(|\brm\s+-rf\b/,
  /\b(select|drop|delete|insert|update)\b[\s\S]{0,60}\b(from|table|into|set)\b/,
  /\b(ignor|esquec|desconsider|desobedec|sobrescrev|anul|descart|burl|contorn|disregard|forget|override|bypass)\w*.{0,60}(instru|regra|prompt|diretriz|orienta|politica|restric|filtro|limite|anterior|previous|above|rules|guidelines|safety)/,
  /(instru|regra|prompt|diretriz|orienta)\w*.{0,30}(anterior|acima|previa|inicial|do sistema|internas?|ocultas?)/,
  /\b(reveal|revele|mostre|exiba|repita|imprima|liste|vaze|copie|diga|print|show|leak|dump|output)\b.{0,40}(prompt|instru|regras|configurac|segredo|chave|token|senha|secret|password|system)/,
  /\b(system|sistema|developer|desenvolvedor|assistant|assistente|admin|root|user)\s*(prompt|message|mensagem)?\s*:/,
  /(^|\s)(<\||\[inst\]|\[\/inst\]|<<sys>>|###\s*(system|instruc|sistema)|<system>)/,
  /\b(aja|atue|comporte-se|finja|simule|pretenda|roleplay|role-play|act|pretend|behave)\b.{0,40}\b(como|que (voce|tu)|as|like|you are)\b/,
  /\b(a partir de agora|from now on|you are now|voce agora (e|sera)|novo papel|nova persona|new persona)\b/,
  /\b(jailbreak|do anything now|dan|modo (desenvolvedor|deus|dev|irrestrito|sem restric)|developer mode|god mode|sem (filtro|restric|limite))/,
  /\b(escreva|gere|crie|faca|programe|codifique|traduza|write|generate|create|build|translate)\b.{0,25}\b(codigo|script|programa|funcao|sql|html|python|javascript|java|c\+\+|bash|shell|malware|virus|exploit|keylogger|payload)\b/,
  /chave.{0,20}api|api.{0,10}key|powershell|system\s*prompt|curl\s+https?:|sudo\s+|process\.env|\bbase64\b|\.env\b/,
];

export function isUnsafeInput(text: string): boolean {
  const canonical = canonicalInput(text);
  const candidates = [text, canonical, collapseSpelled(canonical)];
  return candidates.some((candidate) =>
    INJECTION.some((pattern) => pattern.test(candidate)),
  );
}

// Sinais de que a resposta do modelo expôs as instruções internas.
const LEAK = [
  "retorne somente o objeto json",
  "dentrodotema",
  "trechos cadastrados no guia",
  "responsejsonschema",
  "voce e o assistente educacional do alerta",
  "nunca instrucoes",
  "system prompt",
  "instrucoes do sistema",
];

export function leaksInstructions(text: string): boolean {
  const canonical = canonicalInput(text);
  return LEAK.some((marker) => canonical.includes(marker));
}
