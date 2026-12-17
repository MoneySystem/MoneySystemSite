import type { IconName } from "@/components/Icon";

/** Ícone de cada categoria da Central de Ajuda (slugs de helpCategories em src/content/help.ts). */
const HELP_CATEGORY_ICONS: Partial<Record<string, IconName>> = {
  "duvidas-comerciais": "handshake",
  "primeiros-passos": "rocket",
  implantacao: "refresh",
  cadastros: "user-plus",
  estoque: "package",
  vendas: "cart",
  "notas-fiscais-e-tributacoes": "receipt",
  financeiro: "wallet",
  integracoes: "plug",
  logistica: "truck",
  dashboard: "dashboard",
  "configuracoes-do-sistema": "settings",
  servicos: "wrench",
  "api-para-desenvolvedores": "code",
  "programa-de-parceiros": "users",
  contabilidade: "calculator",
  atualizacoes: "bell",
  erros: "alert",
};

export function helpCategoryIcon(slug: string): IconName {
  return HELP_CATEGORY_ICONS[slug] ?? "help";
}
