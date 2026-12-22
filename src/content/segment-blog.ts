import {
  annualBillingMonths,
  distributorPriceNote,
  planPrice,
  plans,
} from "./plans";
import type { BlogPost } from "./types";

/**
 * Posts de decisão de compra e de dúvida fiscal por segmento. Regra fiscal só
 * entra com fonte oficial em `sources`; preço vem de `plans.ts`.
 */
export const segmentBlogPosts: BlogPost[] = [
  {
    slug: "quanto-custa-sistema-para-loja-de-insulfilm",
    title: "Quanto custa um sistema para loja de insulfilm e PPF?",
    seoTitle: "Quanto custa sistema para loja de insulfilm?",
    excerpt:
      "Preços reais, o que muda entre um sistema só de película e um sistema de gestão completo, e as perguntas para fazer antes de assinar.",
    shortAnswer:
      "Em dezembro de 2026, encontramos sistemas para loja de insulfilm com preço público a partir de R$ 69,90 por mês, nos programas só de película, e a partir de R$ 119 por mês no plano anual, em sistema de gestão geral. No MoneySystem, os planos começam em R$ 190 por mês, a emissão de nota fiscal entra a partir do plano Ouro, de R$ 290, e o teste é grátis em qualquer plano.",
    publishedAt: "2026-12-21",
    author: "Equipe MoneySystem",
    categories: ["Películas e PPF", "Gestão Empresarial"],
    readingTime: "4 min de leitura",
    entities: ["MoneySystem", "Insulfilm", "PPF", "Películas Automotivas", "Preço de sistema"],
    relatedSlugs: [
      "2025-03-12-sistema-para-mercado-de-peliculas",
      "como-trocar-de-sistema-de-gestao-sem-perder-dados",
      "como-controlar-estoque",
      "2025-08-22-lunarfilm-35-anos-transformacao-gestao-moneysystem",
    ],
    faqs: [
      {
        question: "Vale a pena pagar mais caro por um sistema completo?",
        answer:
          "Depende do que você faz fora do sistema hoje. Se a loja só precisa de orçamento e agenda, um programa simples pode bastar. Se nota fiscal, contas a pagar, estoque e garantia vivem em lugares separados, compare o preço do sistema completo com a soma das ferramentas e do tempo gasto para juntar tudo.",
      },
      {
        question: "O MoneySystem cobra pela migração dos dados?",
        answer:
          "Não. Na contratação, a equipe transfere sem custo adicional produtos, clientes e lançamentos financeiros disponíveis no sistema anterior.",
      },
    ],
    sections: [
      {
        heading: "Por que os preços variam tanto",
        paragraphs: [
          "Existem dois tipos de produto com o mesmo nome. O primeiro é o programa feito só para película: orçamento, agenda e controle do rolo. O segundo é o [sistema de gestão para películas e PPF](/solucoes/peliculas-e-ppf), que também cuida de nota fiscal, contas, DRE e equipe.",
          "O primeiro costuma ser mais barato. O segundo substitui mais ferramentas. Comparar os dois só pela mensalidade leva à escolha errada nos dois sentidos.",
        ],
      },
      {
        heading: "Quanto custa o MoneySystem",
        table: {
          caption: "Planos do MoneySystem com preço mensal, preço anual e para quem serve",
          head: ["Plano", "Mensal", "Anual", "Para quem"],
          rows: plans
            .filter((plan) => plan.name !== "Distribuidoras")
            .map((plan) => [
              plan.name,
              planPrice.format(plan.monthlyPrice),
              planPrice.format(plan.monthlyPrice * annualBillingMonths),
              plan.description,
            ]),
        },
        paragraphs: [
          "No pagamento anual, você tem 12 meses pelo valor de 10. O teste é grátis em qualquer plano, inclusive o Diamante, e o estoque controla bobina, metragem e outras unidades de medida.",
        ],
      },
      {
        heading: "O que entra na conta além da mensalidade",
        bullets: [
          "Limite de usuários: quem atende, quem aplica e quem cuida do caixa precisam de acesso.",
          "[Emissão de nota fiscal](/recursos/emissao-de-nota-fiscal): está incluída, é cobrada à parte ou não existe?",
          "Migração: quem passa clientes e produtos para o sistema novo?",
          "Fidelidade e cancelamento: quanto custa sair?",
          "Suporte: você fala com uma pessoa ou só com um robô?",
        ],
      },
      {
        heading: "Perguntas para levar à demonstração",
        numbered: [
          "Mostre um orçamento de insulfilm virando ordem de serviço.",
          "Mostre como o material daquele carro sai do estoque.",
          "Procure a garantia de um serviço antigo pelo cliente.",
          "Emita a nota do serviço no cenário fiscal da minha loja.",
          "Mostre quanto sobrou no mês depois das despesas.",
        ],
        note: "Peça para ver essas cinco cenas com um serviço seu. Um sistema pode ter a função na lista e mesmo assim não servir para o jeito da sua loja.",
      },
    ],
  },
  {
    slug: "nota-fiscal-oficina-pecas-e-mao-de-obra",
    title: "Nota fiscal de oficina: como separar peças e mão de obra",
    seoTitle: "Nota fiscal de oficina: peças e mão de obra",
    excerpt:
      "Qual documento a oficina emite para peças e para serviço, o que mudou para o Simples Nacional em novembro de 2026 e como evitar retrabalho.",
    shortAnswer:
      "Em geral, a oficina emite dois documentos: NF-e ou NFC-e para as peças, que ficam sujeitas ao ICMS, e NFS-e para a mão de obra, que fica sujeita ao ISS. Desde 1º de novembro de 2026, microempresas e empresas de pequeno porte do Simples Nacional devem emitir a NFS-e pelo Emissor Nacional.",
    publishedAt: "2026-12-21",
    author: "Equipe MoneySystem",
    categories: ["Emissão Fiscal", "Oficinas"],
    readingTime: "4 min de leitura",
    entities: ["MoneySystem", "Oficina", "NF-e", "NFC-e", "NFS-e", "ICMS", "ISS", "Simples Nacional"],
    relatedSlugs: [
      "como-emitir-nota-fiscal",
      "como-organizar-ordens-de-servico",
      "como-controlar-estoque",
    ],
    faqs: [
      {
        question: "Posso colocar peça e mão de obra na mesma nota?",
        answer:
          "Em geral, não: peça e serviço seguem impostos e autorizadores diferentes. Podem existir regras locais ou regimes específicos, por isso confirme com a contabilidade antes de definir o padrão da oficina.",
      },
      {
        question: "Funilaria e pintura também são serviço?",
        answer:
          "Sim. Funilaria e lanternagem aparecem no item 14.12 da lista de serviços da Lei Complementar 116, e a pintura de objetos aparece no item 14.05.",
      },
    ],
    sources: [
      {
        label: "Lei Complementar nº 116/2003, lista de serviços, item 14 (Câmara dos Deputados)",
        href: "https://www2.camara.leg.br/legin/fed/leicom/2003/leicomplementar-116-31-julho-2003-492028-publicacaooriginal-1-pl.html",
      },
      {
        label: "NFS-e Nacional obrigatória para o Simples a partir de 1º de novembro de 2026 (Receita Federal)",
        href: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/simples-nacional-nfs-e-nacional-sera-obrigatoria-para-me-e-epp-a-partir-de-1o-de-novembro-de-2026",
      },
    ],
    sections: [
      {
        heading: "Por que são dois documentos",
        paragraphs: [
          "A Lei Complementar 116 coloca o conserto e a manutenção de veículos na lista de serviços do ISS, mas ressalva que as peças e partes empregadas ficam sujeitas ao ICMS. Por isso o mesmo atendimento da [oficina](/solucoes/oficinas) costuma gerar uma nota de mercadoria e uma nota de serviço.",
        ],
        table: {
          caption: "Documento e imposto para peças e para mão de obra na oficina",
          head: ["O que foi cobrado", "Documento usual", "Imposto", "Quem autoriza"],
          rows: [
            ["Peças", "NF-e ou NFC-e", "ICMS", "Secretaria da Fazenda do estado"],
            ["Mão de obra", "NFS-e", "ISS", "Emissor Nacional ou município, conforme o regime"],
          ],
        },
      },
      {
        heading: "O que mudou para o Simples Nacional",
        paragraphs: [
          "A Resolução CGSN nº 191/2026 tornou a NFS-e de padrão nacional obrigatória, desde 1º de novembro de 2026, para microempresas e empresas de pequeno porte do Simples que prestam serviço sujeito a essa nota.",
          "Segundo a Receita Federal, as regras de CBS e IBS para quem está no Simples passam a produzir efeitos a partir de 1º de janeiro de 2027.",
        ],
        note: "Os prazos da reforma tributária mudaram mais de uma vez em 2026. Confirme com a contabilidade o que vale para a sua oficina antes de alterar a configuração.",
      },
      {
        heading: "Separe no orçamento, não na hora da nota",
        paragraphs: [
          "O retrabalho aparece quando o orçamento traz um valor único e alguém precisa adivinhar depois quanto era peça. Se a [ordem de serviço](/recursos/ordem-de-servico) já nasce com as peças de um lado e a mão de obra do outro, a informação chega pronta para a nota, para o estoque e para o caixa.",
        ],
      },
      {
        heading: "Passo a passo para o atendimento",
        numbered: [
          "Liste peças e serviços em linhas separadas no orçamento.",
          "Registre a aprovação do cliente.",
          "Dê baixa nas peças usadas na ordem de serviço.",
          "Confira cadastro do cliente e tributação de cada item.",
          "Emita a nota das peças e a nota do serviço.",
          "Registre o recebimento uma vez, ligado ao mesmo atendimento.",
        ],
      },
      {
        heading: "Onde o sistema ajuda",
        paragraphs: [
          "No MoneySystem, produtos e serviços fazem parte do mesmo atendimento. A [emissão fiscal](/recursos/emissao-de-nota-fiscal), disponível a partir do plano Ouro, inclui a NFS-e de padrão nacional. Você pode testar grátis com um atendimento da sua oficina antes de contratar.",
        ],
      },
    ],
  },
  {
    slug: "mdf-e-entrega-com-frota-propria",
    title: "MDF-e na entrega com frota própria: quando é obrigatório?",
    seoTitle: "MDF-e na entrega própria: quando emitir?",
    excerpt:
      "Quem precisa emitir o manifesto ao entregar em veículo próprio, quem está dispensado, quando emitir e quando encerrar.",
    shortAnswer:
      "Sim, em regra: quem emite NF-e e transporta a mercadoria em veículo próprio ou arrendado, ou com transportador autônomo contratado, deve emitir o MDF-e. A regra está no Ajuste SINIEF 21/2010. MEI e quem não é inscrito como contribuinte do ICMS estão entre os dispensados nesse caso.",
    publishedAt: "2026-12-21",
    author: "Equipe MoneySystem",
    categories: ["Distribuição", "Transporte"],
    readingTime: "4 min de leitura",
    entities: ["MoneySystem", "MDF-e", "Distribuidora", "Frota própria", "NF-e", "Rotas"],
    relatedSlugs: [
      "como-emitir-nota-fiscal",
      "como-controlar-estoque",
      "como-funciona-um-erp",
    ],
    faqs: [
      {
        question: "Preciso de MDF-e com uma nota só no veículo?",
        answer:
          "A redação atual do Ajuste SINIEF 21/2010 não exige mais de uma nota: ela fala em transporte de bens ou mercadorias por quem emite NF-e. Versões antigas da regra citavam mais de uma NF-e, e é daí que vem a confusão.",
      },
      {
        question: "MEI precisa emitir MDF-e?",
        answer:
          "Ao transportar a própria mercadoria com NF-e, o MEI está entre os dispensados pela cláusula terceira-A do Ajuste SINIEF 21/2010.",
      },
    ],
    sources: [
      {
        label: "Ajuste SINIEF 21/2010, texto com alterações (CONFAZ)",
        href: "https://www.confaz.fazenda.gov.br/legislacao/ajustes/2010/AJ_021_10",
      },
    ],
    sections: [
      {
        heading: "Quem precisa emitir",
        paragraphs: [
          "O manifesto reúne em um documento as notas que estão no veículo. Para uma [distribuidora](/solucoes/distribuidoras) com caminhão próprio, ele faz parte da rotina de saída, junto da separação e do faturamento.",
        ],
        table: {
          caption: "Situações comuns de entrega e a regra do MDF-e",
          head: ["Situação", "Regra geral"],
          rows: [
            ["Emite NF-e e entrega em veículo próprio ou arrendado", "Emite MDF-e"],
            ["Emite NF-e e contrata transportador autônomo", "Emite MDF-e, salvo se o autônomo emitir pelo regime da Nota Fiscal Fácil"],
            ["Transportadora que emite CT-e", "A transportadora emite o MDF-e"],
            ["MEI transportando a própria mercadoria com NF-e", "Dispensado"],
            ["Não inscrito como contribuinte do ICMS", "Dispensado"],
          ],
        },
        note: "Os estados podem ter regras próprias para trajetos internos. Confirme com a contabilidade ou com a Secretaria da Fazenda como funciona na sua região.",
      },
      {
        heading: "Quando emitir e quando encerrar",
        paragraphs: [
          "O MDF-e deve ser emitido no término do carregamento e antes do início do transporte. Depois do percurso, ele precisa ser encerrado. Trocar de veículo ou incluir mercadoria no meio do caminho também pede atenção, porque pode exigir encerramento e novo manifesto.",
        ],
      },
      {
        heading: "Rotina de saída sem correria",
        numbered: [
          "Feche os pedidos da rota e confira o estoque.",
          "Emita as notas dos pedidos.",
          "Confira veículo, motorista e carga.",
          "Emita o manifesto ao terminar o carregamento.",
          "Encerre o manifesto no fim do percurso.",
          "Registre entregas, devoluções e recebimentos do dia.",
        ],
      },
      {
        heading: "Onde o sistema ajuda",
        paragraphs: [
          `${distributorPriceNote} Ele também traz os recursos do Diamante. Pedido, [estoque](/recursos/controle-de-estoque), nota e recebimento ficam na mesma base, então a saída do caminhão não depende de redigitar o que a venda já registrou.`,
        ],
      },
    ],
  },
  {
    slug: "como-trocar-de-sistema-de-gestao-sem-perder-dados",
    title: "Como trocar de sistema de gestão sem perder dados",
    seoTitle: "Trocar de sistema de gestão sem perder dados",
    excerpt:
      "O que exportar, o que limpar, como escolher a data da virada e o que conferir antes de desligar o sistema antigo.",
    shortAnswer:
      "Para trocar de sistema sem perder dados, exporte clientes, produtos, saldos e contas em aberto, corrija duplicidades, escolha uma data de virada e confira uma amostra antes de começar. Mantenha o acesso ao sistema antigo até guardar os documentos fiscais e conferir o primeiro fechamento.",
    publishedAt: "2026-12-21",
    author: "Equipe MoneySystem",
    categories: ["ERP", "Gestão Empresarial"],
    readingTime: "4 min de leitura",
    entities: ["MoneySystem", "ERP", "Migração de Dados", "Troca de sistema"],
    relatedSlugs: [
      "como-escolher-um-erp",
      "erp-ou-planilha",
      "como-organizar-uma-empresa",
    ],
    faqs: [
      {
        question: "Quais dados o MoneySystem migra?",
        answer:
          "Na contratação, a equipe transfere sem custo adicional produtos, clientes e lançamentos financeiros disponíveis no sistema anterior. O formato e o que está disponível são confirmados antes de começar.",
      },
      {
        question: "Preciso parar a empresa para trocar de sistema?",
        answer:
          "Não necessariamente. O mais comum é preparar os cadastros com antecedência e virar em um dia de pouco movimento, com uma data clara a partir da qual tudo é lançado só no sistema novo.",
      },
    ],
    sections: [
      {
        heading: "O que levar e o que deixar",
        paragraphs: [
          "Nem tudo precisa ir para o [novo ERP](/erp). Cadastro duplicado e produto que não existe mais só carregam a bagunça para a casa nova.",
        ],
        table: {
          caption: "O que migrar, o que revisar e o que arquivar na troca de sistema",
          head: ["Informação", "O que fazer", "Cuidado"],
          rows: [
            ["Clientes e fornecedores", "Migrar", "Junte duplicados antes"],
            ["Produtos e serviços", "Migrar", "Revise unidade, preço e tributação"],
            ["Saldo de estoque", "Contar e lançar", "Use contagem física, não o saldo antigo"],
            ["Contas a pagar e a receber em aberto", "Migrar", "Confira vencimento e valor"],
            ["Notas fiscais já emitidas", "Baixar e guardar", "Salve os arquivos XML fora do sistema antigo"],
          ],
        },
      },
      {
        heading: "Escolha uma data de virada",
        paragraphs: [
          "Duas fontes oficiais ao mesmo tempo é o que mais causa erro. Defina o dia em que o sistema antigo para de receber lançamentos e avise a equipe inteira. Começo de mês costuma facilitar a conferência do [fluxo de caixa e da DRE](/recursos/fluxo-de-caixa-e-dre).",
        ],
      },
      {
        heading: "Passo a passo da troca",
        numbered: [
          "Liste o que a empresa usa hoje, inclusive planilhas.",
          "Exporte os dados e guarde uma cópia intacta.",
          "Limpe cadastros duplicados e itens sem uso.",
          "Importe e confira uma amostra de cada tipo.",
          "Faça uma venda, uma nota e um recebimento de teste.",
          "Vire na data combinada e acompanhe a primeira semana de perto.",
          "Compare o primeiro fechamento com o banco e o estoque.",
        ],
      },
      {
        heading: "Antes de cancelar o sistema antigo",
        bullets: [
          "Baixe os XML das notas e os relatórios que a contabilidade pede.",
          "Confira multa, fidelidade e aviso prévio no contrato.",
          "Pergunte por quanto tempo o acesso continua depois do cancelamento.",
          "Confirme que ninguém mais lança informação lá.",
        ],
      },
      {
        heading: "Como o MoneySystem conduz a mudança",
        paragraphs: [
          "A equipe faz uma reunião completa e sem custo para entender a operação e, na contratação, transfere os dados disponíveis sem custo adicional. Você pode ver antes como ficaria na sua rotina nas [soluções por segmento](/solucoes).",
        ],
      },
    ],
  },
];
