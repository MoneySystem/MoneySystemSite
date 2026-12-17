import type { IconName } from "@/components/Icon";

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
  "Demonstração focada no seu segmento",
  "Migração gratuita na contratação",
  "Sem compromisso",
];

export const genericAdContent: AdLandingContent = {
  slug: null,
  path: "/ad",
  metaTitle: "Gestão para negócios automotivos",
  metaDescription:
    "Organize serviços, estoque, financeiro e emissão fiscal do seu negócio automotivo com o MoneySystem.",
  eyebrow: "Para oficinas, centros automotivos e estética automotiva",
  h1: "Seu negócio automotivo, do orçamento ao caixa, em ordem.",
  subtitle:
    "Centralize serviços, estoque, financeiro e emissão fiscal. Veja na prática como o MoneySystem se adapta à sua operação, sem compromisso.",
  highlights: DEFAULT_HIGHLIGHTS,
  benefitsEyebrow: "Uma conversa direta sobre sua operação",
  benefitsTitle: "Veja como a rotina automotiva pode ficar mais simples.",
  benefits: [
    {
      icon: "wrench",
      title: "Do orçamento à ordem de serviço.",
      text: "Atendimento, execução e cobrança ficam conectados.",
    },
    {
      icon: "package",
      title: "Peças e produtos sob controle.",
      text: "Estoque e movimentações ficam visíveis para a equipe.",
    },
    {
      icon: "database",
      title: "Mude sem começar do zero.",
      text: "Produtos, clientes e lançamentos financeiros podem ser transferidos.",
    },
    {
      icon: "users",
      title: "Receba uma demonstração do seu cenário.",
      text: "Quem atende é gente, e a conversa é sem compromisso.",
    },
  ],
  whatsappMessage:
    "Olá! Vim pelo anúncio do MoneySystem e quero ver uma demonstração para o meu negócio automotivo.",
  whatsappRef: "ad-whatsapp",
  formRef: "ad-form",
};

type SegmentCopy = Pick<
  AdLandingContent,
  "metaTitle" | "h1" | "subtitle" | "benefitsTitle" | "benefits" | "whatsappMessage"
> & {
  slug: "oficinas" | "autopecas" | "peliculas-e-ppf";
  eyebrow?: string;
};

const SEGMENT_COPY: SegmentCopy[] = [
  {
    slug: "oficinas",
    metaTitle: "Sistema para oficina: demonstração",
    // Opção A do plano (PLANO-MELHORIA.md, 5.1).
    h1: "Sua oficina com orçamento, peças e caixa num só lugar.",
    subtitle:
      "Em 20 minutos, mostramos no seu caso como emitir OS e nota, controlar o estoque de peças e ver o caixa no celular. Sem compromisso.",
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
      "Olá! Tenho uma oficina, vim pelo anúncio do MoneySystem e quero ver uma demonstração.",
  },
  {
    slug: "autopecas",
    metaTitle: "Sistema para autopeças: demonstração",
    h1: "Sua autopeças com estoque, vendas e notas num só lugar.",
    subtitle:
      "Na demonstração, mostramos no seu caso como cada venda baixa o estoque, gera a nota e entra no financeiro. Sem compromisso.",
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
      "Olá! Tenho uma autopeças, vim pelo anúncio do MoneySystem e quero ver uma demonstração.",
  },
  {
    slug: "peliculas-e-ppf",
    metaTitle: "Sistema para películas e PPF: demonstração",
    h1: "Películas e PPF com agenda, materiais e garantia num só lugar.",
    subtitle:
      "Na demonstração, mostramos no seu caso como ligar orçamento, agenda, material usado, garantia, nota e recebimento. Sem compromisso.",
    benefitsTitle: "Cada aplicação conectada da agenda ao caixa.",
    benefits: [
      {
        icon: "calendar",
        title: "Orçamento aprovado vira agenda.",
        text: "A aprovação reserva o horário e o aplicador responsável pelo serviço.",
      },
      {
        icon: "film",
        title: "Material baixado por aplicação.",
        text: "Películas e materiais usados saem do estoque vinculados à ordem de serviço.",
      },
      {
        icon: "shield",
        title: "Garantia no histórico do veículo.",
        text: "Cliente, veículo, serviço e garantia ficam juntos para consultas futuras.",
      },
    ],
    whatsappMessage:
      "Olá! Trabalho com películas/PPF, vim pelo anúncio do MoneySystem e quero ver uma demonstração.",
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

  return {
    ...genericAdContent,
    ...copy,
    slug: copy.slug,
    path: `/ad/${copy.slug}`,
    metaDescription: solution.description,
    eyebrow: copy.eyebrow ?? solution.eyebrow,
    benefitsEyebrow: solution.title,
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
