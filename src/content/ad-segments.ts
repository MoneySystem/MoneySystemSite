import type { IconName } from "@/components/Icon";

import { pricesNote, trialPeriodText } from "./plans";
import type { ContentFaq } from "./resources";
import { getSolution, type SolutionContent } from "./solutions";

/**
 * Conteúdo das landings de anúncio: a /ad genérica e as /ad/[segmento].
 * Cada página tem H1, subtítulo, benefícios, mensagem de WhatsApp e `Ref`
 * próprios, alinhados ao grupo de anúncio. Nome, dores e fluxo do segmento
 * vêm de `solutions.ts` pelo slug, para não divergir das páginas de solução.
 */

export type AdBenefit = {
  icon: IconName;
  title: string;
  text: string;
};

export type AdLandingContent = {
  /** `null` na /ad genérica. */
  slug: string | null;
  path: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  highlights: string[];
  faqs: ContentFaq[];
  benefitsEyebrow: string;
  benefitsTitle: string;
  benefits: AdBenefit[];
  /** Dor + fluxo do segmento, lidos de `solutions.ts`. */
  segment?: {
    name: string;
    pain: string;
    flowTitle: string;
    steps: string[];
    href: string;
  };
  whatsappMessage: string;
  /** `Ref`/`data-cta` do botão direto de WhatsApp. */
  whatsappRef: string;
  /** `Ref` do WhatsApp do formulário e coluna `origem` da planilha. */
  formRef: string;
};

const DEFAULT_HIGHLIGHTS = [
  "Migração dos seus dados sem custo na contratação",
  "NFS-e nacional, NF-e e NFC-e a partir do plano Ouro",
  "Atendimento feito por pessoas",
];

/** Passos do teste. Só o que a equipe confirmou: sem prazo nem condição inventada. */
export const TRIAL_STEPS = [
  {
    title: "Deixe nome e WhatsApp.",
    text: "É só isso para começar. A conversa segue no WhatsApp.",
  },
  {
    title: "Escolha o plano e teste.",
    text: `Uma pessoa da equipe entende sua rotina e libera o teste no plano que você quiser, até o mais completo. ${trialPeriodText}`,
  },
  {
    title: "Gostou? A gente leva seus dados.",
    text: "Na contratação, transferimos produtos, clientes e lançamentos financeiros do sistema atual sem custo adicional.",
  },
];

const COMMON_FAQS: ContentFaq[] = [
  {
    question: "Como funciona o teste grátis?",
    answer: `Você pode testar qualquer plano, inclusive o mais completo. Uma pessoa da equipe conversa com você pelo WhatsApp, entende sua rotina e libera o teste. ${trialPeriodText}`,
  },
  {
    question: "Quanto custa depois do teste?",
    answer: `${pricesNote} No pagamento anual, você tem 12 meses pelo valor de 10.`,
  },
  {
    question: "O sistema emite nota fiscal?",
    answer:
      "Sim, a partir do plano Ouro: NF-e, NFC-e e NFS-e, inclusive no padrão nacional. A tributação da sua empresa é confirmada com a contabilidade.",
  },
  {
    question: "Vou ter que cadastrar tudo de novo?",
    answer:
      "Não. Na contratação, a equipe transfere sem custo adicional os produtos, clientes e lançamentos financeiros disponíveis no seu sistema atual.",
  },
];

export const genericAdContent: AdLandingContent = {
  slug: null,
  path: "/ad",
  metaTitle: "Sistema automotivo: teste grátis",
  metaDescription:
    "Teste grátis o sistema que organiza serviços, estoque, financeiro e nota fiscal do seu negócio automotivo.",
  eyebrow: "Para oficinas, centros automotivos e estética automotiva",
  h1: "Seu negócio automotivo em ordem, do orçamento ao caixa.",
  subtitle:
    "Ordem de serviço, estoque, nota fiscal e financeiro no mesmo sistema. Teste na sua rotina antes de decidir.",
  highlights: DEFAULT_HIGHLIGHTS,
  faqs: COMMON_FAQS,
  benefitsEyebrow: "O que muda no dia a dia",
  benefitsTitle: "Você registra uma vez. O resto acompanha.",
  // Sem link para as landings de segmento: o clique perderia as UTMs do anúncio.
  benefits: [
    {
      icon: "wrench",
      title: "Oficina e centro automotivo",
      text: "Orçamento, ordem de serviço, peças usadas, nota e caixa no mesmo atendimento.",
    },
    {
      icon: "film",
      title: "Insulfilm, películas e PPF",
      text: "Estoque por bobina e metragem, agenda do aplicador e garantia no histórico do carro.",
    },
    {
      icon: "cog",
      title: "Autopeças",
      text: "Venda no balcão que baixa o estoque, gera a nota e entra no financeiro.",
    },
  ],
  whatsappMessage:
    "Olá! Vim pelo anúncio do MoneySystem e quero testar grátis no meu negócio automotivo.",
  whatsappRef: "ad-whatsapp",
  formRef: "ad-form",
};

type SegmentCopy = Pick<
  AdLandingContent,
  "metaTitle" | "h1" | "subtitle" | "benefitsTitle" | "benefits" | "whatsappMessage"
> & {
  /** Dúvida própria do segmento, antes das comuns. */
  ownFaqs: ContentFaq[];
  slug: "oficinas" | "autopecas" | "peliculas-e-ppf";
  eyebrow?: string;
};

const SEGMENT_COPY: SegmentCopy[] = [
  {
    slug: "oficinas",
    metaTitle: "Sistema para oficina: teste grátis",
    h1: "Orçamento, peças e caixa da sua oficina num só lugar.",
    subtitle:
      "Abra a OS, dê baixa nas peças, emita a nota e veja o caixa no celular. Teste na sua oficina antes de decidir.",
    benefitsTitle: "Da entrada do carro ao recebimento, no mesmo sistema.",
    benefits: [
      {
        icon: "wrench",
        title: "Orçamento que vira ordem de serviço.",
        text: "Cliente, veículo, serviços, responsáveis e prazos ficam no mesmo histórico.",
      },
      {
        icon: "package",
        title: "Peças baixadas na própria OS.",
        text: "Peças e materiais usados no atendimento saem do estoque e ficam registrados.",
      },
      {
        icon: "receipt",
        title: "Nota e caixa no mesmo fluxo.",
        text: "Ao concluir, a oficina emite a nota e acompanha o recebimento no financeiro.",
      },
    ],
    whatsappMessage:
      "Olá! Tenho uma oficina, vim pelo anúncio do MoneySystem e quero testar grátis.",
    ownFaqs: [
      {
        question: "Peça e mão de obra ficam separadas?",
        answer:
          "Sim. Produtos e serviços fazem parte da mesma ordem de serviço, em itens próprios, e seguem para o estoque, a nota e o financeiro.",
      },
    ],
  },
  {
    slug: "autopecas",
    metaTitle: "Sistema para autopeças: teste grátis",
    h1: "Estoque, balcão e nota da sua autopeças num só lugar.",
    subtitle:
      "Cada venda baixa o estoque, gera a nota e entra no financeiro. Teste na sua loja antes de decidir.",
    benefitsTitle: "Menos conferência entre o balcão e a gestão.",
    benefits: [
      {
        icon: "package",
        title: "Cadastro de produtos confiável.",
        text: "Produtos e histórico de movimentação ficam centralizados para toda a equipe.",
      },
      {
        icon: "store",
        title: "Venda ligada ao estoque.",
        text: "A venda registrada no balcão segue para estoque e faturamento sem controles paralelos.",
      },
      {
        icon: "chart",
        title: "Nota, recebimento e resultado.",
        text: "Notas fiscais, recebimentos e DRE ajudam a separar movimento de resultado.",
      },
    ],
    whatsappMessage:
      "Olá! Tenho uma autopeças, vim pelo anúncio do MoneySystem e quero testar grátis.",
    ownFaqs: [
      {
        question: "Serve para quem vende peça e também instala?",
        answer:
          "Sim. O sistema organiza venda de produtos, prestação de serviços ou os dois no mesmo atendimento.",
      },
    ],
  },
  {
    slug: "peliculas-e-ppf",
    metaTitle: "Sistema para insulfilm e PPF: teste grátis",
    h1: "Bobina, agenda e garantia da sua loja de película num só lugar.",
    subtitle:
      "Saiba quanto resta de cada bobina, quem aplica o quê e até quando vale a garantia. Teste na sua loja antes de decidir.",
    benefitsTitle: "Cada aplicação conectada da agenda ao caixa.",
    benefits: [
      {
        icon: "calendar",
        title: "Orçamento aprovado vira agenda.",
        text: "A aprovação reserva o horário e o aplicador responsável pelo serviço.",
      },
      {
        icon: "film",
        title: "Bobina e metragem no estoque.",
        text: "Controle por bobina, metragem e outras unidades. O material usado sai do estoque pela ordem de serviço.",
      },
      {
        icon: "shield",
        title: "Garantia no histórico do veículo.",
        text: "Cliente, veículo, serviço e garantia ficam juntos para consultas futuras.",
      },
    ],
    whatsappMessage:
      "Olá! Trabalho com películas/PPF, vim pelo anúncio do MoneySystem e quero testar grátis.",
    ownFaqs: [
      {
        question: "O estoque controla bobina e metragem?",
        answer:
          "Sim. Dá para controlar por bobina, por metragem e por várias outras unidades de medida, conforme a sua loja trabalha.",
      },
    ],
  },
];

function segmentFlow(solution: SolutionContent) {
  const section =
    solution.sections.find((item) => item.numbered?.length) ??
    solution.sections.find((item) => item.bullets?.length);

  return {
    flowTitle: section?.heading ?? solution.title,
    steps: section?.numbered ?? section?.bullets ?? [],
  };
}

function buildSegment(copy: SegmentCopy): AdLandingContent {
  const solution = getSolution(copy.slug);
  if (!solution) {
    throw new Error(`Segmento sem solução correspondente: ${copy.slug}`);
  }

  const { ownFaqs, ...pageCopy } = copy;

  return {
    ...genericAdContent,
    ...pageCopy,
    faqs: [COMMON_FAQS[0], ...ownFaqs, ...COMMON_FAQS.slice(1)],
    slug: copy.slug,
    path: `/ad/${copy.slug}`,
    metaDescription: solution.description,
    eyebrow: copy.eyebrow ?? solution.eyebrow,
    segment: {
      name: solution.title,
      pain: solution.shortAnswer[0],
      ...segmentFlow(solution),
      href: `/solucoes/${solution.slug}`,
    },
    whatsappRef: `ad-${copy.slug}-whatsapp`,
    formRef: `ad-${copy.slug}-form`,
  };
}

export const adSegments: AdLandingContent[] = SEGMENT_COPY.map(buildSegment);

export function getAdSegment(slug: string) {
  return adSegments.find((segment) => segment.slug === slug);
}
