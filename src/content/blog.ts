import type { BlogPost } from "./types";
import { evergreenBlogPosts } from "./evergreen-blog";
import { segmentBlogPosts } from "./segment-blog";

const existingBlogPosts: BlogPost[] = [
  {
    slug: "2025-11-05-moneysystem-erp-completo-para-pequenas-empresas",
    title: "MoneySystem: O ERP Completo que Sua Empresa Precisa",
    seoTitle: "ERP completo para pequenas empresas",
    excerpt:
      "Entenda como centralizar financeiro, estoque, vendas, serviços e emissão fiscal sem perder a visão do que realmente acontece na empresa.",
    publishedAt: "2025-11-05",
    author: "Ney Moraes",
    categories: ["Gestão Empresarial", "Tecnologia"],
    readingTime: "6 min de leitura",
    relatedSlugs: [
      "o-que-e-erp",
      "como-funciona-um-erp",
      "como-escolher-um-erp",
      "como-organizar-uma-empresa",
    ],
    sections: [
      {
        heading: "O problema não é a falta de informação",
        paragraphs: [
          "[Pequenas](/solucoes/pequenas-empresas) e [médias empresas](/solucoes/medias-empresas) costumam ter muitos dados e poucas respostas. Uma planilha mostra parte do financeiro, mensagens guardam pedidos, o estoque depende da memória da equipe e a emissão fiscal acontece em outra ferramenta.",
          "O custo aparece na conferência: alguém precisa reunir tudo para descobrir o que foi vendido, o que entrou no caixa e o que ainda ficou pendente.",
        ],
      },
      {
        heading: "O que um ERP precisa reunir",
        bullets: [
          "Clientes, fornecedores, produtos e serviços em cadastros organizados.",
          "Vendas, pedidos e [emissão de notas fiscais](/recursos/emissao-de-nota-fiscal) no mesmo fluxo.",
          "[Contas a pagar e receber](/recursos/controle-financeiro), caixa e DRE para acompanhar o resultado.",
          "Estoque com entradas, saídas e histórico de movimentação.",
          "Agenda, ordens de serviço, garantias e responsabilidades da equipe.",
        ],
        paragraphs: [
          "Ter muitos módulos não basta. O valor está na continuidade entre eles: a venda movimenta o estoque, chega ao financeiro e mantém o histórico do cliente sem repetir o mesmo dado várias vezes.",
        ],
      },
      {
        heading: "Uma implantação que respeita o que já existe",
        paragraphs: [
          "Trocar de sistema não deveria significar começar do zero. Na contratação do MoneySystem, a equipe transfere sem custo adicional os produtos, clientes e lançamentos financeiros do sistema anterior.",
          "Também é feita uma reunião completa, sem custo, para apresentar o sistema de ponta a ponta, entender a operação e responder às dúvidas antes do início.",
        ],
      },
      {
        heading: "Como avaliar se chegou a hora de centralizar",
        bullets: [
          "Você precisa consultar mais de uma ferramenta para responder uma pergunta simples.",
          "O saldo do estoque só é confiável depois de uma conferência manual.",
          "Vendas concluídas demoram para aparecer no financeiro.",
          "A equipe depende de uma pessoa para encontrar informações.",
          "O fechamento do mês consome tempo demais.",
        ],
        note:
          "Uma conversa com a equipe do MoneySystem ajuda a mapear a rotina e confirmar quais módulos e plano fazem sentido para a empresa.",
      },
    ],
  },
  {
    slug: "2025-08-22-lunarfilm-35-anos-transformacao-gestao-moneysystem",
    title: "LunarFilm: 35 Anos de História e Uma Transformação na Gestão",
    seoTitle: "LunarFilm: case de gestão em películas",
    excerpt:
      "A história de uma empresa consolidada do mercado de películas que decidiu organizar a operação com o MoneySystem.",
    publishedAt: "2025-08-22",
    updatedAt: "2026-12-21",
    author: "Ney Moraes",
    categories: ["Cases de Sucesso", "Mercado de Películas"],
    readingTime: "5 min de leitura",
    relatedSlugs: [
      "2025-03-12-sistema-para-mercado-de-peliculas",
      "como-organizar-uma-empresa",
      "como-controlar-estoque",
      "como-organizar-ordens-de-servico",
    ],
    sections: [
      {
        heading: "Experiência de mercado e uma rotina cada vez maior",
        paragraphs: [
          "A LunarFilm trabalha com películas desde 1990 e completou 35 anos em 2025. Com o crescimento da operação, manter clientes, produtos, serviços e números financeiros conectados passou a exigir uma organização compatível com essa trajetória.",
          "O desafio não era apagar o que funcionava, mas dar continuidade ao negócio com informações mais fáceis de acompanhar.",
        ],
      },
      {
        heading: "Modernizar sem perder o histórico",
        paragraphs: [
          "Uma mudança de gestão precisa respeitar cadastros, rotinas e conhecimento acumulado. Por isso, a implantação começa pelo entendimento da operação e pela preparação dos dados que já fazem parte da empresa.",
          "No [MoneySystem para películas e PPF](/solucoes/peliculas-e-ppf), clientes, produtos, movimentações e processos passam a conversar dentro de uma mesma estrutura.",
        ],
      },
      {
        heading: "O que muda quando a informação fica no lugar certo",
        bullets: [
          "O histórico do cliente pode ser consultado sem depender de conversas antigas.",
          "Produtos e materiais usados na operação permanecem ligados ao [estoque](/recursos/controle-de-estoque).",
          "Serviços, documentos e financeiro seguem uma sequência mais clara.",
          "A gestão ganha uma visão comum para acompanhar o negócio.",
        ],
      },
      {
        heading: "Uma transformação feita com acompanhamento",
        paragraphs: [
          "Tecnologia sozinha não organiza uma empresa. Configuração, migração e orientação fazem parte do resultado. A experiência da LunarFilm reforça a importância de implantar o sistema junto com quem conhece a rotina.",
          "Para deixar claro: a LunarFilm e o MoneySystem fazem parte do mesmo grupo.",
        ],
        note:
          "A equipe MoneySystem oferece migração de produtos, clientes e lançamentos financeiros, reunião completa de apresentação e suporte feito por pessoas.",
      },
    ],
  },
  {
    slug: "2025-03-15-pro-labore-empresarios-mercado-peliculas",
    title: "Pró-Labore: Você Está Pagando a Si Mesmo Corretamente?",
    excerpt:
      "Veja por que separar a remuneração do sócio do dinheiro da empresa é essencial para entender o resultado real do negócio.",
    publishedAt: "2025-03-15",
    author: "Ney Moraes",
    categories: ["Gestão Financeira", "Empreendedorismo"],
    readingTime: "7 min de leitura",
    relatedSlugs: [
      "como-controlar-fluxo-de-caixa",
      "como-organizar-uma-empresa",
      "2025-03-14-5-erros-financeiros",
    ],
    sections: [
      {
        heading: "Pró-labore não é retirada livre",
        paragraphs: [
          "Pró-labore é a remuneração de quem trabalha na administração da empresa. Ele precisa ser tratado como uma despesa planejada, diferente da distribuição de lucros e das retiradas pessoais feitas sem critério.",
          "Quando o sócio usa o caixa conforme a necessidade do mês, o [resultado da empresa](/recursos/fluxo-de-caixa-e-dre) deixa de ser confiável.",
        ],
      },
      {
        heading: "Como chegar a um valor coerente",
        numbered: [
          "Liste as atividades e responsabilidades exercidas pelo sócio.",
          "Compare a remuneração com uma função equivalente no mercado.",
          "Avalie a capacidade de caixa sem esconder custos da operação.",
          "Defina uma data e uma regra fixa para o pagamento.",
          "Valide encargos e obrigações com a contabilidade.",
        ],
      },
      {
        heading: "O que acompanhar todos os meses",
        bullets: [
          "Receita, custos e despesas da empresa.",
          "Fluxo de caixa previsto e realizado.",
          "Margem e lucro depois do pró-labore.",
          "Retiradas extraordinárias dos sócios.",
        ],
        paragraphs: [
          "Registrar essas movimentações no [financeiro](/recursos/controle-financeiro) e no DRE ajuda a separar desempenho empresarial de decisões pessoais.",
        ],
      },
      {
        heading: "Organização antes de aumento",
        paragraphs: [
          "O melhor momento para rever o pró-labore não é apenas quando a receita cresce. A revisão deve considerar a consistência do caixa, os compromissos futuros e a rentabilidade real.",
        ],
        note:
          "Este conteúdo é informativo. A definição e a tributação do pró-labore devem ser confirmadas com o contador responsável pela empresa.",
      },
    ],
  },
  {
    slug: "2025-03-14-5-erros-financeiros",
    title: "5 Erros Financeiros que Estão Matando o Lucro da Sua Loja",
    excerpt:
      "Cinco falhas comuns que escondem o resultado, apertam o caixa e dificultam decisões em lojas e empresas de serviços.",
    publishedAt: "2025-03-14",
    author: "Ney Moraes",
    categories: ["Gestão Financeira", "Mercado de Películas"],
    readingTime: "6 min de leitura",
    relatedSlugs: [
      "como-controlar-fluxo-de-caixa",
      "como-controlar-estoque",
      "2025-03-15-pro-labore-empresarios-mercado-peliculas",
    ],
    sections: [
      {
        heading: "1. Misturar dinheiro pessoal e empresarial",
        paragraphs: [
          "Pagamentos pessoais feitos pelo caixa da empresa distorcem despesas, saldo e lucro. Defina contas separadas, pró-labore e uma rotina para registrar qualquer retirada.",
        ],
      },
      {
        heading: "2. Olhar apenas para o saldo bancário",
        paragraphs: [
          "Saldo mostra o presente, mas não revela boletos a vencer, vendas parceladas ou impostos futuros. O [fluxo de caixa](/recursos/fluxo-de-caixa-e-dre) precisa reunir realizado e previsto.",
        ],
      },
      {
        heading: "3. Formar preço sem todos os custos",
        paragraphs: [
          "Produto, material, comissão, imposto, taxa de cartão, mão de obra e despesas fixas influenciam a margem. Vender mais não resolve um preço calculado de forma incompleta.",
        ],
      },
      {
        heading: "4. Deixar dinheiro parado no estoque",
        paragraphs: [
          "Excesso e falta são sintomas diferentes do mesmo problema: comprar sem uma leitura clara de giro e demanda. Acompanhe [entradas, saídas e itens sem movimentação](/recursos/controle-de-estoque).",
        ],
      },
      {
        heading: "5. Fechar o mês tarde demais",
        paragraphs: [
          "Quando despesas ficam sem categoria e recebimentos não são conciliados, a decisão chega depois do problema. Uma rotina curta de conferência durante o mês reduz o retrabalho no fechamento.",
        ],
        note:
          "O MoneySystem conecta vendas, estoque, contas e DRE para que a empresa acompanhe o resultado sem reconstruí-lo em planilhas.",
      },
    ],
  },
  {
    slug: "2025-03-12-sistema-para-mercado-de-peliculas",
    title: "A Solução para o Mercado de Películas Automotivas e PPF",
    excerpt:
      "Entenda como ligar orçamento, ordem de serviço, materiais, nota, garantia e financeiro em uma única rotina.",
    publishedAt: "2025-03-12",
    author: "Ney Moraes",
    categories: ["Sistemas para Empresas", "Mercado de Películas"],
    readingTime: "5 min de leitura",
    relatedSlugs: [
      "como-organizar-ordens-de-servico",
      "como-controlar-estoque",
      "como-emitir-nota-fiscal",
      "2025-08-22-lunarfilm-35-anos-transformacao-gestao-moneysystem",
    ],
    sections: [
      {
        heading: "Um serviço movimenta várias áreas",
        paragraphs: [
          "No mercado de películas e PPF, um orçamento aprovado altera a agenda, reserva material, envolve um aplicador, gera uma entrega e precisa chegar ao financeiro. Quando cada etapa está em uma ferramenta, a conferência fica para o final. O [sistema para películas automotivas e PPF](/solucoes/peliculas-e-ppf) do MoneySystem mantém essas etapas no mesmo histórico.",
        ],
      },
      {
        heading: "O fluxo que o sistema precisa acompanhar",
        numbered: [
          "Cadastrar cliente e veículo.",
          "Preparar orçamento e registrar a aprovação.",
          "Abrir a ordem de serviço com data e responsável.",
          "Vincular películas, PPF e demais materiais utilizados.",
          "Concluir o serviço com nota fiscal, garantia e histórico.",
          "Acompanhar recebimento, despesas e resultado.",
        ],
      },
      {
        heading: "Estoque e histórico deixam de ser ilhas",
        paragraphs: [
          "Materiais usados no atendimento precisam refletir no [estoque](/recursos/controle-de-estoque). O mesmo vale para o histórico: saber o que foi instalado, quando e em qual veículo ajuda no pós-venda e no atendimento de garantias.",
        ],
      },
      {
        heading: "Implantação para quem já está operando",
        paragraphs: [
          "A empresa não precisa pausar para recadastrar tudo. Na contratação, o MoneySystem transfere sem custo adicional produtos, clientes e lançamentos financeiros do sistema anterior.",
          "Uma reunião completa apresenta a plataforma de ponta a ponta e organiza a entrada da equipe.",
        ],
      },
    ],
  },
];

function materializeEvergreenPost(
  post: (typeof evergreenBlogPosts)[number],
): BlogPost {
  return {
    slug: post.slug,
    title: post.title,
    seoTitle: post.seoTitle,
    excerpt: post.excerpt,
    shortAnswer: post.shortAnswer,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    author: post.author,
    categories: [...post.categories],
    readingTime: post.readingTime,
    entities: [...post.entities],
    relatedSlugs: [...post.relatedSlugs],
    faqs: post.faqs.map((faq) => ({
      question: faq.question,
      answer: faq.answer,
    })),
    sections: post.sections.map((section) => ({
      heading: section.heading,
      ...("paragraphs" in section
        ? { paragraphs: [...section.paragraphs] }
        : {}),
      ...("bullets" in section ? { bullets: [...section.bullets] } : {}),
      ...("numbered" in section ? { numbered: [...section.numbered] } : {}),
      ...("note" in section ? { note: section.note } : {}),
    })),
  };
}

export const blogPosts: BlogPost[] = [
  ...segmentBlogPosts,
  ...evergreenBlogPosts.map(materializeEvergreenPost),
  ...existingBlogPosts,
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
