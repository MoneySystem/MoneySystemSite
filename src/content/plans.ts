export const annualBillingMonths = 10;
export const planPrice = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

export const plans = [
  {
    name: "Prata",
    monthlyPrice: 190,
    description: "Para colocar os números e a rotina essencial em ordem.",
    features: [
      "DRE",
      "Relatórios completos",
      "Agenda básica",
      "Contas a pagar",
      "Até 2 usuários",
    ],
  },
  {
    name: "Ouro",
    monthlyPrice: 290,
    description: "Para acompanhar a operação e emitir notas fiscais.",
    features: [
      "Tudo do plano Prata",
      "Emissão de notas fiscais",
      "Previsão de vendas",
      "Agenda inteligente",
      "Até 5 usuários",
    ],
    featured: true,
    badge: "Inclui emissão fiscal",
  },
  {
    name: "Diamante",
    monthlyPrice: 790,
    description: "Para uma operação completa e uma equipe maior.",
    features: [
      "Tudo do plano Ouro",
      "Mony, a IA no WhatsApp",
      "Controle de ponto",
      "Treinamento especializado",
      "Usuários ilimitados",
    ],
    mony: true,
  },
  {
    name: "Distribuidoras",
    monthlyPrice: 1190,
    description: "Para rotas, frota e uma distribuição organizada.",
    features: [
      "Recursos do Diamante",
      "Mony, a IA no WhatsApp",
      "Gerenciamento de rotas e frota",
      "Manifesto de transporte",
      "Integrações e painéis operacionais",
    ],
    mony: true,
  },
];

const monthlyPriceOf = (name: string) => {
  const plan = plans.find((item) => item.name === name);
  if (!plan) throw new Error(`Plano inexistente: ${name}`);
  return planPrice.format(plan.monthlyPrice);
};

/** Oferta confirmada pelo dono em 21/12/2026: vale para todos os planos. */
export const trialNote = "Teste grátis em qualquer plano.";

/**
 * Duração do teste, ex.: "14 dias". PENDENTE DO TIME: enquanto for null, o site
 * diz que o período é combinado na conversa e não promete prazo.
 */
export const TRIAL_LENGTH: string | null = null;

export const trialPeriodText = TRIAL_LENGTH
  ? `São ${TRIAL_LENGTH} de teste.`
  : "O período é combinado na conversa.";

export const pricesNote = `Planos a partir de ${monthlyPriceOf("Prata")} por mês. Com nota fiscal, a partir de ${monthlyPriceOf("Ouro")}.`;

/** Teste e preço de entrada, para o topo das páginas de segmento e das landings. */
export const startingPriceNote = `${trialNote} ${pricesNote}`;

/** Rotas, frota e manifesto só existem no plano Distribuidoras. */
export const distributorPriceNote = `${trialNote} Plano Distribuidoras: ${monthlyPriceOf("Distribuidoras")} por mês, com rotas, frota e manifesto de transporte.`;
