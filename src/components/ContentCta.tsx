import { Icon, type IconName } from "@/components/Icon";
import { WhatsAppCta } from "@/components/WhatsAppCta";
import { MEASURED_RESPONSE_TIME, SUPPORT_HOURS } from "@/lib/site";

export type ContentTopic =
  | "financeiro"
  | "estoque"
  | "fiscal"
  | "servicos"
  | "geral";

/** Origem do CTA: vira o começo do `data-cta`/`Ref` (ex.: "blog-meio"). */
type ContentCtaSource = "blog" | "ajuda" | "erro";

type ContentCtaProps = {
  topic: ContentTopic;
  source: ContentCtaSource;
  /** "meio" = cartão compacto dentro do texto; "fim" = faixa escura depois do artigo. */
  placement: "meio" | "fim";
  /** Título do artigo, usado na mensagem de suporte. */
  articleTitle?: string;
};

const TOPIC_PATTERNS: [ContentTopic, RegExp][] = [
  ["financeiro", /financ|caixa|\bdre\b|pr[oó]-?labore|contab/i],
  ["estoque", /estoque|invent[aá]rio|log[ií]stica/i],
  ["fiscal", /fiscal|nota|nf-?e|nfc-?e|nfs-?e|tribut/i],
  ["servicos", /servi[cç]o|ordem/i],
];

/** Tema do post pela primeira categoria que casar, na ordem em que aparecem. */
export function topicFromCategories(categories: readonly string[]): ContentTopic {
  for (const category of categories) {
    const match = TOPIC_PATTERNS.find(([, pattern]) => pattern.test(category));
    if (match) return match[0];
  }
  return "geral";
}

const HELP_CATEGORY_TOPICS: Partial<Record<string, ContentTopic>> = {
  financeiro: "financeiro",
  contabilidade: "financeiro",
  dashboard: "financeiro",
  estoque: "estoque",
  logistica: "estoque",
  "notas-fiscais-e-tributacoes": "fiscal",
  erros: "fiscal",
  servicos: "servicos",
};

export function topicFromHelpCategory(slug: string): ContentTopic {
  return HELP_CATEGORY_TOPICS[slug] ?? "geral";
}

type SalesCopy = {
  icon: IconName;
  eyebrow: string;
  title: string;
  text: string;
  button: string;
  message: string;
};

const SALES_COPY: Record<ContentTopic, SalesCopy> = {
  financeiro: {
    icon: "wallet",
    eyebrow: "Financeiro em ordem",
    title: "Veja contas, caixa e DRE da sua empresa no mesmo lugar.",
    text: "Uma pessoa da equipe mostra o MoneySystem com a sua rotina, em uma reunião sem custo.",
    button: "Ver o financeiro funcionando",
    message:
      "Olá! Li um conteúdo sobre gestão financeira no site do MoneySystem e quero ver como o sistema organiza contas, caixa e DRE.",
  },
  estoque: {
    icon: "package",
    eyebrow: "Estoque que acompanha a venda",
    title: "Entradas, saídas e saldo ligados à operação.",
    text: "Veja na reunião, sem custo, como venda, serviço e estoque ficam no mesmo fluxo.",
    button: "Ver o estoque funcionando",
    message:
      "Olá! Li um conteúdo sobre controle de estoque no site do MoneySystem e quero ver como o sistema funciona na minha empresa.",
  },
  fiscal: {
    icon: "receipt",
    eyebrow: "Nota fiscal no fluxo",
    title: "Emita a nota a partir da venda ou do serviço já registrado.",
    text: "A emissão fiscal está disponível a partir do plano Ouro. O cenário da sua empresa é confirmado na reunião.",
    button: "Conversar sobre emissão fiscal",
    message:
      "Olá! Li um conteúdo sobre nota fiscal no site do MoneySystem e quero entender como a emissão funciona na minha empresa.",
  },
  servicos: {
    icon: "wrench",
    eyebrow: "Serviços com histórico",
    title: "Ordens, agenda, materiais e cobrança na mesma sequência.",
    text: "Mostre como o trabalho acontece hoje e veja o MoneySystem aplicado à sua rotina.",
    button: "Ver ordens de serviço",
    message:
      "Olá! Li um conteúdo sobre ordens de serviço no site do MoneySystem e quero ver como o sistema organiza meus atendimentos.",
  },
  geral: {
    icon: "dashboard",
    eyebrow: "Leve essa organização para a empresa",
    title: "Conheça o MoneySystem de ponta a ponta.",
    text: "A reunião é completa, sem custo e feita por uma pessoa da nossa equipe.",
    button: "Falar com especialista",
    message:
      "Olá! Li um conteúdo no site do MoneySystem e quero agendar uma reunião sem custo para conhecer o sistema.",
  },
};

const SUPPORT_TITLES: Record<ContentTopic, string> = {
  financeiro: "Fale com o suporte sobre o financeiro.",
  estoque: "Fale com o suporte sobre o estoque.",
  fiscal: "Fale com o suporte sobre a emissão fiscal.",
  servicos: "Fale com o suporte sobre ordens de serviço.",
  geral: "Fale com uma pessoa do suporte.",
};

/** Linha opcional de horário/tempo de resposta: só aparece quando o time informar os dados. */
function SupportPromise() {
  if (!SUPPORT_HOURS && !MEASURED_RESPONSE_TIME) return null;
  return (
    <p className="content-cta__meta">
      <Icon name="clock" size={16} />
      {[
        SUPPORT_HOURS?.label,
        MEASURED_RESPONSE_TIME
          ? `primeira resposta em ${MEASURED_RESPONSE_TIME} (medido)`
          : null,
      ]
        .filter(Boolean)
        .join(" · ")}
    </p>
  );
}

/**
 * CTA contextual por tema (PLANO-MELHORIA.md, 5.5). No blog vende a reunião;
 * na Ajuda leva ao suporte. O clique é medido pelo listener do MetaPixel via `data-cta`.
 */
export function ContentCta({
  topic,
  source,
  placement,
  articleTitle,
}: ContentCtaProps) {
  const cta = source === "blog" ? `blog-${placement}` : source === "erro" ? "ajuda-erro" : "ajuda-artigo";

  if (source !== "blog") {
    const message = articleTitle
      ? `Olá! Preciso de ajuda com${source === "erro" ? " o erro" : ""}: ${articleTitle}`
      : "Olá! Preciso de ajuda com o MoneySystem.";

    return (
      <section className="content-cta content-cta--support" data-theme="dark">
        <div className="container content-cta__inner">
          <span className="content-cta__icon" aria-hidden="true">
            <Icon name="life-buoy" size={26} />
          </span>
          <div>
            <p className="eyebrow eyebrow--bright">Ainda não resolveu?</p>
            <h2>{SUPPORT_TITLES[topic]}</h2>
            <p>
              Envie o contexto e, se possível, a mensagem completa exibida pelo
              sistema. Não envie senhas nem o arquivo do certificado.
            </p>
            <SupportPromise />
            {source === "erro" ? (
              <p className="content-cta__prospect">
                Ainda não usa o MoneySystem?{" "}
                <WhatsAppCta
                  message={SALES_COPY[topic].message}
                  cta="ajuda-erro-comercial"
                  className="text-link"
                >
                  Conheça o sistema em uma reunião sem custo
                </WhatsAppCta>
              </p>
            ) : null}
          </div>
          <WhatsAppCta message={message} cta={cta} className="button button--primary">
            Falar com o suporte
          </WhatsAppCta>
        </div>
      </section>
    );
  }

  const copy = SALES_COPY[topic];

  if (placement === "meio") {
    return (
      <aside className="content-cta content-cta--inline" aria-label={copy.eyebrow}>
        <span className="content-cta__icon" aria-hidden="true">
          <Icon name={copy.icon} size={22} />
        </span>
        <div>
          <p className="content-cta__eyebrow">{copy.eyebrow}</p>
          <p className="content-cta__title">{copy.title}</p>
          <WhatsAppCta message={copy.message} cta={cta} className="text-link">
            {copy.button}
          </WhatsAppCta>
        </div>
      </aside>
    );
  }

  return (
    <section className="content-cta content-cta--band" data-theme="dark">
      <div className="container content-cta__inner">
        <span className="content-cta__icon" aria-hidden="true">
          <Icon name={copy.icon} size={26} />
        </span>
        <div>
          <p className="eyebrow eyebrow--bright">{copy.eyebrow}</p>
          <h2>{copy.title}</h2>
          <p>{copy.text}</p>
        </div>
        <WhatsAppCta message={copy.message} cta={cta} className="button button--primary">
          {copy.button}
        </WhatsAppCta>
      </div>
    </section>
  );
}
