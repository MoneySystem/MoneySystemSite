export const SITE_NAME = "MoneySystem";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://moneysystem.com.br";

export const WHATSAPP_NUMBER =
  process.env.WHATSAPP_NUMBER?.replace(/\D/g, "") || "5548988745520";

export const LOGIN_URL = "https://app.moneysystem.com.br/";

export const NAVIGATION = [
  { label: "ERP", href: "/erp" },
  { label: "Recursos", href: "/recursos" },
  { label: "Soluções", href: "/solucoes" },
  { label: "Planos", href: "/#planos" },
  { label: "Blog", href: "/blog" },
  { label: "Ajuda", href: "/ajuda" },
] as const;

export const HOME_WHATSAPP_MESSAGE =
  "Olá! Vim pelo site do MoneySystem e quero agendar uma reunião completa, sem custo, para entender como o sistema pode funcionar na minha empresa.";

export const AUTOMOTIVE_WHATSAPP_MESSAGE =
  "Olá! Vim pela página da solução automotiva e quero agendar uma reunião sem custo para conhecer o MoneySystem.";

export type SupportHours = {
  /** Texto exibido, ex.: "Segunda a sexta, das 8h às 18h". */
  label: string;
  /** Dias da semana com atendimento (0 = domingo). */
  days: readonly number[];
  open: number;
  close: number;
};

/**
 * Horário oficial de atendimento. PENDENTE DO TIME (PLANO-MELHORIA.md, seção 10):
 * enquanto for null, o site não mostra horário nem o selo "aberto agora".
 */
export const SUPPORT_HOURS: SupportHours | null = null;

/**
 * Tempo de primeira resposta medido (P75), ex.: "15 minutos". PENDENTE DO TIME:
 * enquanto for null, o site não promete prazo de resposta.
 */
export const MEASURED_RESPONSE_TIME: string | null = null;

/**
 * Monta o link do WhatsApp. `ref` identifica a origem do clique (ex.: "home-hero")
 * e vai no fim da mensagem para o comercial registrar na planilha.
 */
export function createWhatsAppUrl(message: string, ref?: string) {
  const text = ref ? `${message}\n\nRef: ${ref}` : message;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, `${SITE_URL}/`).toString();
}
