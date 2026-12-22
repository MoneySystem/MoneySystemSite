import { getBlogPost } from "@/content/blog";
import type { BlogPost } from "@/content/types";
import { plans, trialPeriodText } from "./plans";

export {
  annualBillingMonths,
  distributorPriceNote,
  planPrice,
  plans,
  startingPriceNote,
} from "./plans";

export const painPoints = [
  {
    label: "No fim do mês",
    title: "O movimento foi grande. Mas quanto realmente sobrou?",
  },
  {
    label: "Durante o dia",
    title: "Cobranças, pedidos e serviços dependem da sua memória.",
  },
  {
    label: "Na operação",
    title: "O estoque acaba antes que alguém perceba.",
  },
  {
    label: "Na decisão",
    title: "A resposta existe, só está espalhada em lugares diferentes.",
  },
];


export const faqs = [
  {
    question: "Quanto custa o MoneySystem?",
    answer:
      "Os planos começam em R$ 190 por mês (Prata). No pagamento anual, você tem 12 meses de acesso pelo valor de 10 mensalidades. A reunião de apresentação e a migração dos dados não têm custo.",
  },
  {
    question: "Meus dados ficam seguros?",
    answer:
      "Adotamos medidas técnicas e organizacionais proporcionais ao serviço para reduzir riscos de acesso, alteração, perda ou divulgação indevida. Os detalhes estão na página de segurança e nos Termos de Uso e Privacidade.",
  },
  {
    question: "Posso testar o sistema antes de contratar?",
    answer:
      `Sim. O teste é grátis em qualquer plano, inclusive o mais completo. ${trialPeriodText} Também fazemos uma reunião sem custo para entender sua operação e apresentar o MoneySystem de ponta a ponta.`,
  },
  {
    question: "Vou precisar cadastrar tudo novamente?",
    answer:
      "Não. Na contratação, nossa equipe transfere sem custo adicional os produtos, clientes e lançamentos financeiros disponíveis no seu sistema atual.",
  },
  {
    question: "O MoneySystem emite notas fiscais?",
    answer:
      "Sim, NF-e, NFC-e e NFS-e, inclusive no padrão nacional. A emissão fiscal está disponível a partir do plano Ouro. Na reunião, confirmamos os documentos e as regras necessários para sua empresa.",
  },
  {
    question: "O sistema atende o meu segmento?",
    answer:
      "O MoneySystem atende empresas de produtos, serviços e distribuição. Uma pessoa da nossa equipe avalia sua rotina e indica a configuração adequada.",
  },
  {
    question: "Como funciona o suporte?",
    answer:
      "O atendimento é feito por pessoas da nossa equipe, pelo WhatsApp. A Mony é um recurso do sistema para consultar a empresa, não o suporte.",
  },
  {
    question: "Em quais planos a Mony está disponível?",
    answer:
      "A Mony, IA do MoneySystem pelo WhatsApp, está incluída exclusivamente nos planos Diamante e Distribuidoras.",
  },
];


export const guides = [
  { title: "O que é um ERP e como funciona?", action: "Ler a explicação", href: "/erp", post: getBlogPost("o-que-e-erp") },
  { title: "Como organizar uma empresa?", action: "Ver o passo a passo", href: "/blog/como-organizar-uma-empresa", post: getBlogPost("como-organizar-uma-empresa") },
  { title: "Como escolher um ERP?", action: "Comparar com segurança", href: "/blog/como-escolher-um-erp", post: getBlogPost("como-escolher-um-erp") },
];

export function readingMinutes(post: BlogPost) {
  const text = post.sections.flatMap(({ heading, paragraphs, bullets, numbered, note }) => [
    heading, ...(paragraphs ?? []), ...(bullets ?? []), ...(numbered ?? []), note ?? "",
  ]).join(" ").trim();
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 220));
}

// TODO(time): perguntas de objeção que dependem de resposta oficial (PLANO-MELHORIA.md, seção 10):
// fidelidade/cancelamento, tempo de implantação e "funciona com meu contador?".
// Só entram no FAQ depois de validadas pelo jurídico e pela operação.

/** Política de cancelamento validada pelo jurídico. Enquanto for null, não aparece nos planos. */
export const CANCELLATION_POLICY: string | null = null;

/** Recursos por plano, acumulados, para a tabela comparativa. */
export function comparisonRows() {
  const rows: { feature: string; plans: boolean[] }[] = [];
  plans.forEach((plan, planIndex) => {
    plan.features
      .filter((feature) => !/^(Tudo do|Recursos do)/.test(feature) && !/usuários/i.test(feature))
      .forEach((feature) => {
        if (rows.some((row) => row.feature === feature)) return;
        rows.push({
          feature,
          plans: plans.map((_, index) => index >= planIndex),
        });
      });
  });
  return rows;
}

export const usersPerPlan = plans.reduce<string[]>((list, plan) => {
  const users = plan.features.find((feature) => /usuários/i.test(feature));
  list.push(users ?? list.at(-1) ?? "Sob consulta");
  return list;
}, []);

