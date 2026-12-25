const CONTROL_CHARACTERS = /[\u0000-\u001f\u007f-\u009f]/g;
const SPREADSHEET_FORMULA_PREFIX = /^[=+\-@]/;
const ALLOWED_ATTRIBUTION_KEYS = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
  "msclkid",
  "referrer",
  "landing_url",
]);
const BRAZILIAN_AREA_CODES = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34,
  35, 37, 38, 41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62,
  63, 64, 65, 66, 67, 68, 69, 71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85,
  86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
]);

/** Versão do texto de consentimento exibido no passo 1 (vai para a planilha). */
export const LEAD_CONSENT_VERSION = "ad-lgpd-2026-12-teste";
/** Origem padrão do formulário da /ad. Páginas de segmento usam `ad-<segmento>-form`. */
export const DEFAULT_LEAD_ORIGIN = "ad-form";
const LEAD_ORIGIN_PATTERN = /^ad(?:-[a-z0-9]+)*-form$/;
const SUBMISSION_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export type LeadAction = "create" | "update";

export type LeadInput = {
  nome: string;
  whatsapp: string;
  /** Opcional desde o formulário em 2 passos: responde-se no passo 2. */
  possuiFiliais?: boolean;
  desejaEmitirNota?: boolean;
  submissionId: string;
  origem: string;
  attribution?: Record<string, string>;
  website?: string;
  startedAt?: number;
};

export type LeadField =
  | "nome"
  | "whatsapp"
  | "possuiFiliais"
  | "desejaEmitirNota";

export type LeadErrors = Partial<Record<LeadField | "form", string>>;

export type LeadValidation =
  | {
      ok: true;
      data: LeadInput & {
        nome: string;
        whatsapp: string;
        whatsappLocal: string;
        whatsappInternational: string;
        whatsappFormatted: string;
        attribution: Record<string, string>;
      };
    }
  | {
      ok: false;
      errors: LeadErrors;
    };

export type LeadUpdateInput = {
  submissionId: string;
  nome: string;
  origem: string;
  possuiFiliais?: boolean;
  desejaEmitirNota?: boolean;
};

export type LeadUpdateValidation =
  | { ok: true; data: LeadUpdateInput }
  | { ok: false; errors: LeadErrors };

function compactSpaces(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function sanitizeSpreadsheetCell(value: string) {
  const normalized = compactSpaces(
    value.normalize("NFKC").replace(CONTROL_CHARACTERS, ""),
  );

  return SPREADSHEET_FORMULA_PREFIX.test(normalized)
    ? `'${normalized}`
    : normalized;
}

export function normalizeBrazilianWhatsApp(value: string) {
  let digits = value.replace(/\D/g, "");

  if ((digits.length === 12 || digits.length === 13) && digits.startsWith("55")) {
    digits = digits.slice(2);
  }

  if (digits.length !== 10 && digits.length !== 11) {
    return null;
  }

  const areaCode = Number(digits.slice(0, 2));
  if (!BRAZILIAN_AREA_CODES.has(areaCode)) {
    return null;
  }

  if (digits.length === 11 && digits[2] !== "9") {
    return null;
  }

  const subscriber = digits.slice(2);
  if (/^0+$/.test(subscriber)) {
    return null;
  }

  return digits;
}

export function formatBrazilianWhatsApp(localDigits: string) {
  if (localDigits.length === 11) {
    return `(${localDigits.slice(0, 2)}) ${localDigits.slice(2, 7)}-${localDigits.slice(7)}`;
  }

  return `(${localDigits.slice(0, 2)}) ${localDigits.slice(2, 6)}-${localDigits.slice(6)}`;
}

function cleanAttribution(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(value)
      .filter(
        ([key, item]) =>
          ALLOWED_ATTRIBUTION_KEYS.has(key) && typeof item === "string",
      )
      .map(([key, item]) => [
        key,
        sanitizeSpreadsheetCell((item as string).slice(0, 500)),
      ])
      .filter(([, item]) => Boolean(item)),
  );
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function validateName(value: unknown, errors: LeadErrors) {
  const rawName = typeof value === "string" ? value : "";
  const cleanName = compactSpaces(rawName.normalize("NFKC"));

  if (!cleanName) {
    errors.nome = "Informe seu nome.";
  } else if (
    cleanName.length < 2 ||
    cleanName.length > 80 ||
    CONTROL_CHARACTERS.test(cleanName)
  ) {
    errors.nome = "Digite seu nome ou como prefere ser chamado.";
  }

  CONTROL_CHARACTERS.lastIndex = 0;
  return cleanName;
}

function validateOptionalAnswer(
  input: Record<string, unknown>,
  field: "possuiFiliais" | "desejaEmitirNota",
  errors: LeadErrors,
) {
  const value = input[field];
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "boolean") {
    errors[field] = "Selecione uma opção para continuar.";
    return undefined;
  }
  return value;
}

function validateSubmissionId(value: unknown, errors: LeadErrors) {
  const submissionId = typeof value === "string" ? value : "";
  if (!SUBMISSION_ID_PATTERN.test(submissionId)) {
    errors.form = "Não foi possível identificar o envio. Atualize a página.";
  }
  return submissionId;
}

/** `undefined` vira a origem padrão; qualquer valor fora do padrão é recusado. */
function validateOrigin(value: unknown) {
  if (value === undefined) return DEFAULT_LEAD_ORIGIN;
  if (
    typeof value === "string" &&
    value.length <= 60 &&
    LEAD_ORIGIN_PATTERN.test(value)
  ) {
    return value;
  }
  return null;
}

/**
 * Lê a operação pedida. Sem `action`, vale "create" (contrato anterior ao
 * formulário em 2 passos). Qualquer outro valor é recusado: esta rota não
 * repassa `feedback` nem outras operações do Apps Script.
 */
export function getLeadAction(value: unknown): LeadAction | null {
  if (!isPlainObject(value)) return null;
  if (value.action === undefined || value.action === "create") return "create";
  if (value.action === "update") return "update";
  return null;
}

/** Passo 1: nome + WhatsApp. Cria a linha na planilha. */
export function validateLeadInput(value: unknown): LeadValidation {
  if (!isPlainObject(value)) {
    return { ok: false, errors: { form: "Dados inválidos." } };
  }

  const input = value;
  const allowedKeys = new Set([
    "action",
    "nome",
    "whatsapp",
    "possuiFiliais",
    "desejaEmitirNota",
    "submissionId",
    "origem",
    "attribution",
    "website",
    "startedAt",
  ]);
  const hasUnexpectedKey = Object.keys(input).some((key) => !allowedKeys.has(key));
  const origem = validateOrigin(input.origem);

  if (
    hasUnexpectedKey ||
    (input.action !== undefined && input.action !== "create") ||
    !origem
  ) {
    return { ok: false, errors: { form: "Dados inválidos." } };
  }

  const errors: LeadErrors = {};
  const cleanName = validateName(input.nome, errors);

  const rawWhatsApp =
    typeof input.whatsapp === "string" ? input.whatsapp.slice(0, 40) : "";
  const localWhatsApp = normalizeBrazilianWhatsApp(rawWhatsApp);

  if (!rawWhatsApp) {
    errors.whatsapp = "Informe seu número de WhatsApp.";
  } else if (!localWhatsApp) {
    errors.whatsapp = "Confira o DDD e o número informado.";
  }

  const possuiFiliais = validateOptionalAnswer(input, "possuiFiliais", errors);
  const desejaEmitirNota = validateOptionalAnswer(
    input,
    "desejaEmitirNota",
    errors,
  );
  const submissionId = validateSubmissionId(input.submissionId, errors);

  if (Object.keys(errors).length > 0 || !localWhatsApp) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      nome: sanitizeSpreadsheetCell(cleanName),
      whatsapp: rawWhatsApp,
      whatsappLocal: localWhatsApp,
      whatsappInternational: `55${localWhatsApp}`,
      whatsappFormatted: formatBrazilianWhatsApp(localWhatsApp),
      possuiFiliais,
      desejaEmitirNota,
      submissionId,
      origem,
      attribution: cleanAttribution(input.attribution),
      website: typeof input.website === "string" ? input.website : "",
      startedAt:
        typeof input.startedAt === "number" ? input.startedAt : undefined,
    },
  };
}

/** Passo 2 (opcional): atualiza a mesma linha pelo `submissionId`. */
export function validateLeadUpdateInput(value: unknown): LeadUpdateValidation {
  if (!isPlainObject(value)) {
    return { ok: false, errors: { form: "Dados inválidos." } };
  }

  const allowedKeys = new Set([
    "action",
    "submissionId",
    "nome",
    "origem",
    "possuiFiliais",
    "desejaEmitirNota",
  ]);
  const hasUnexpectedKey = Object.keys(value).some(
    (key) => !allowedKeys.has(key),
  );
  const origem = validateOrigin(value.origem);

  if (hasUnexpectedKey || value.action !== "update" || !origem) {
    return { ok: false, errors: { form: "Dados inválidos." } };
  }

  const errors: LeadErrors = {};
  const cleanName = validateName(value.nome, errors);
  const possuiFiliais = validateOptionalAnswer(value, "possuiFiliais", errors);
  const desejaEmitirNota = validateOptionalAnswer(
    value,
    "desejaEmitirNota",
    errors,
  );
  const submissionId = validateSubmissionId(value.submissionId, errors);

  if (
    !errors.possuiFiliais &&
    !errors.desejaEmitirNota &&
    possuiFiliais === undefined &&
    desejaEmitirNota === undefined
  ) {
    errors.form = "Responda pelo menos uma pergunta.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      submissionId,
      nome: sanitizeSpreadsheetCell(cleanName),
      origem,
      possuiFiliais,
      desejaEmitirNota,
    },
  };
}

export function buildLeadWhatsAppMessage(input: {
  nome: string;
  possuiFiliais?: boolean;
  desejaEmitirNota?: boolean;
}) {
  const intro = `Olá! Sou ${input.nome} e acabei de preencher o formulário do MoneySystem.`;
  const branchText =
    input.possuiFiliais === undefined
      ? null
      : `${input.possuiFiliais ? "possui" : "não possui"} filiais`;
  const invoiceText =
    input.desejaEmitirNota === undefined
      ? null
      : `${input.desejaEmitirNota ? "deseja" : "não deseja"} emitir nota fiscal`;
  const details = [branchText, invoiceText].filter(Boolean).join(" e ");

  if (!details) {
    return `${intro} Quero testar o sistema grátis e falar com uma pessoa da equipe.`;
  }

  return `${intro} Minha empresa ${details}. Quero falar com um especialista.`;
}

/**
 * Mensagem de quando o envio do formulário falhou: o lead não está na planilha,
 * então a conversa não pode dizer que ele foi recebido.
 */
export function buildLeadFallbackWhatsAppMessage(nome: string) {
  const name = nome.trim();
  const greeting = name ? `Olá! Sou ${name}.` : "Olá!";
  return `${greeting} Tentei enviar o formulário do site e não consegui. Quero testar o MoneySystem grátis.`;
}

function answerCell(value: boolean | undefined) {
  if (value === undefined) return "";
  return value ? "Sim" : "Não";
}

/**
 * Payload do passo 1 (`action: "create"`). Os campos das 8 primeiras colunas
 * da planilha mantêm o contrato anterior; `origem` e `consentimento` vão para
 * colunas novas, depois das existentes.
 */
export function buildLeadUpstreamPayload(
  input: Extract<LeadValidation, { ok: true }>["data"],
  userAgent: string,
  secret?: string,
) {
  const sourceParts = ["/ad"];
  if (input.attribution.utm_source) {
    sourceParts.push(`utm_source=${input.attribution.utm_source}`);
  }
  if (input.attribution.utm_campaign) {
    sourceParts.push(`utm_campaign=${input.attribution.utm_campaign}`);
  }

  return {
    action: "create" as const,
    nome: input.nome,
    whatsapp: `https://wa.me/${input.whatsappInternational}`,
    whatsapp_digitos: input.whatsappInternational,
    whatsapp_formatado: input.whatsappFormatted,
    possui_filiais: answerCell(input.possuiFiliais),
    emite_nf: answerCell(input.desejaEmitirNota),
    fonte: sourceParts.join(" | "),
    timestamp: new Date().toISOString(),
    user_agent: sanitizeSpreadsheetCell(userAgent.slice(0, 500)),
    submission_id: input.submissionId,
    origem: input.origem,
    consentimento: LEAD_CONSENT_VERSION,
    attribution: input.attribution,
    ...(secret ? { secret } : {}),
  };
}

/** Payload do passo 2 (`action: "update"`): só envia o que foi respondido. */
export function buildLeadUpdateUpstreamPayload(
  input: LeadUpdateInput,
  secret?: string,
) {
  return {
    action: "update" as const,
    submission_id: input.submissionId,
    ...(input.possuiFiliais !== undefined
      ? { possui_filiais: answerCell(input.possuiFiliais) }
      : {}),
    ...(input.desejaEmitirNota !== undefined
      ? { emite_nf: answerCell(input.desejaEmitirNota) }
      : {}),
    timestamp: new Date().toISOString(),
    ...(secret ? { secret } : {}),
  };
}

/**
 * Payload de `action: "feedback"` para a aba "Feedback" do mesmo Apps Script
 * (colunas createdAt, path, helpful, comment). Disponível para a rota
 * /api/feedback; a rota de leads não aceita essa operação.
 */
export function buildFeedbackUpstreamPayload(
  input: {
    path: string;
    helpful: boolean;
    comment?: string;
    createdAt?: string;
  },
  secret?: string,
) {
  return {
    action: "feedback" as const,
    path: sanitizeSpreadsheetCell(input.path.slice(0, 300)),
    helpful: input.helpful,
    comment: sanitizeSpreadsheetCell((input.comment ?? "").slice(0, 1000)),
    createdAt: input.createdAt ?? new Date().toISOString(),
    ...(secret ? { secret } : {}),
  };
}
