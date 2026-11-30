/* eslint-disable @next/next/no-html-link-for-pages -- Native links keep the static marketing page free of client-side navigation work. */
import type { Metadata } from "next";

import { ArrowIcon } from "@/components/ArrowIcon";
import { JsonLd } from "@/components/JsonLd";
import { ProductAccordion } from "@/components/ProductAccordion";
import { ProductScreen } from "@/components/ProductScreen";
import { getBlogPost } from "@/content/blog";
import type { BlogPost } from "@/content/types";

import dashboard from "../../public/images/ordem/painel.webp";
import agenda from "../../public/images/ordem/agenda.webp";
import dre from "../../public/images/ordem/dre.webp";
import mobile from "../../public/images/ordem/mobile.webp";
import accounts from "../../public/images/ordem/contas.webp";
import indicators from "../../public/images/ordem/indicadores.webp";

import "./home.css";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppCta } from "@/components/WhatsAppCta";
import {
  absoluteUrl,
  HOME_WHATSAPP_MESSAGE,
} from "@/lib/site";
import {
  combineSchemaGraphs,
  faqSchema,
  ORGANIZATION_ID,
  SOFTWARE_ID,
  webPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "O sistema que coloca sua empresa em ordem",
  description:
    "Organize financeiro, estoque, vendas, notas fiscais, serviços e equipe. Migração gratuita, reunião sem custo e suporte 100% humano.",
  alternates: { canonical: "/" },
};

const painPoints = [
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
    title: "A resposta existe — só está espalhada em lugares diferentes.",
  },
];

const connectedFlow = [
  ["01", "A venda acontece"],
  ["02", "O estoque acompanha"],
  ["03", "A nota fica no fluxo"],
  ["04", "O recebimento não some"],
  ["05", "O resultado aparece"],
];

const benefits = [
  {
    href: "/recursos/fluxo-de-caixa-e-dre",
    title: "Saiba exatamente quanto sobra no fim do mês.",
    screen: { src: dre, alt: "DRE do MoneySystem com faturamento, despesas e evolução mensal" },
    text: "Entradas, saídas, contas e DRE ficam claras sem você remontar a empresa em uma planilha.",
  },
  {
    href: "/recursos/controle-financeiro",
    title: "Pare de descobrir cobranças quando já estão atrasadas.",
    screen: { src: accounts, alt: "Filtros financeiros e aviso de contas pendentes no MoneySystem" },
    text: "Você enxerga o que vence, o que entrou e o que ainda precisa da sua atenção.",
  },
  {
    href: "/recursos/controle-de-estoque",
    title: "Descubra antes quando o estoque está acabando.",
    text: "Acompanhe movimentações e disponibilidade antes que a falta interrompa uma venda ou serviço.",
  },
  {
    href: "/recursos/emissao-de-nota-fiscal",
    title: "Emita a nota sem refazer o trabalho da venda.",
    text: "Pedido, faturamento e emissão fiscal continuam no mesmo caminho, com menos conferência manual.",
  },
  {
    href: "/recursos/clientes-e-vendas",
    title: "Tenha a empresa inteira no mesmo contexto.",
    screen: { src: indicators, alt: "Indicadores de clientes, produtos, pedidos e faturamento do MoneySystem" },
    text: "Clientes, serviços, equipe, metas, comissões e histórico deixam de viver em ferramentas separadas.",
  },
];

const plans = [
  {
    name: "Prata",
    price: "R$ 240",
    suffix: "/mês",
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
    price: "R$ 360",
    suffix: "/mês",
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
    price: "R$ 850",
    suffix: "/mês",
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
    price: "R$ 1.580",
    suffix: "/mês",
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

const faqs = [
  {
    question: "Posso conhecer o sistema antes de contratar?",
    answer:
      "Sim. Fazemos uma reunião completa e sem custo para entender sua operação, apresentar o MoneySystem de ponta a ponta e responder às suas dúvidas.",
  },
  {
    question: "Vou precisar cadastrar tudo novamente?",
    answer:
      "Não. Na contratação, nossa equipe transfere sem custo adicional os produtos, clientes e lançamentos financeiros disponíveis no seu sistema atual.",
  },
  {
    question: "O MoneySystem emite notas fiscais?",
    answer:
      "Sim. A emissão fiscal está disponível a partir do plano Ouro. Na reunião, confirmamos os documentos e as regras necessários para sua empresa.",
  },
  {
    question: "O sistema atende o meu segmento?",
    answer:
      "O MoneySystem atende empresas de produtos, serviços e distribuição. Uma pessoa da nossa equipe avalia sua rotina e indica a configuração adequada.",
  },
  {
    question: "Como funciona o suporte?",
    answer:
      "O atendimento é feito por pessoas, com resposta em até 5 minutos nos canais e períodos informados pela equipe.",
  },
  {
    question: "Em quais planos a Mony está disponível?",
    answer:
      "A Mony, IA do MoneySystem pelo WhatsApp, está incluída exclusivamente nos planos Diamante e Distribuidoras.",
  },
];

const productItems = [
  {
    title: "Comece o dia sabendo onde olhar.",
    description: "Agenda, números e pendências aparecem na mesma visão.",
    screen: <ProductScreen src={agenda} alt="Detalhe da tela real do MoneySystem com a agenda da operação" sizes="(max-width: 820px) 92vw, 650px" />,
  },
  {
    title: "Entenda a empresa sem montar relatório.",
    description: "Financeiro, vendas e operação permanecem conectados.",
    screen: <ProductScreen src={dre} alt="DRE do MoneySystem com indicadores e curva mensal" sizes="(max-width: 820px) 92vw, 650px" />,
  },
  {
    title: "Leve a informação com você.",
    description: "A mesma rotina pode ser acompanhada no computador e no celular.",
    screen: <ProductScreen src={mobile} alt="Painel real do MoneySystem no celular, com atalhos e indicadores" sizes="240px" className="product-screen--mobile" />,
  },
];

const guides = [
  { title: "O que é um ERP e como funciona?", action: "Ler a explicação", href: "/erp", post: getBlogPost("o-que-e-erp") },
  { title: "Como organizar uma empresa?", action: "Ver o passo a passo", href: "/blog/como-organizar-uma-empresa", post: getBlogPost("como-organizar-uma-empresa") },
  { title: "Como escolher um ERP?", action: "Comparar com segurança", href: "/blog/como-escolher-um-erp", post: getBlogPost("como-escolher-um-erp") },
];

function readingMinutes(post: BlogPost) {
  const text = post.sections.flatMap(({ heading, paragraphs, bullets, numbered, note }) => [
    heading, ...(paragraphs ?? []), ...(bullets ?? []), ...(numbered ?? []), note ?? "",
  ]).join(" ").trim();
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 220));
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo" className="home">
        <section className="home-hero">
          <div className="container home-hero__grid">
            <div className="home-hero__content">
              <p className="home-hero__intro">O sistema que coloca sua empresa em ordem</p>
              <h1>Sua empresa não precisa morar na sua cabeça.</h1>
              <p className="home-hero__lead">
                O MoneySystem organiza a operação e mostra o que precisa da sua
                atenção. Você decide com clareza, sem passar o dia apagando
                incêndios.
              </p>
              <div className="button-row">
                <WhatsAppCta
                  message={HOME_WHATSAPP_MESSAGE}
                  className="button button--primary"
                >
                  Quero minha empresa em ordem
                </WhatsAppCta>
                <a
                  className="button button--secondary"
                  href="#como-funciona"
                >
                  Entender como funciona <ArrowIcon direction="down" />
                </a>
              </div>
              <ul className="home-trust-row" aria-label="Diferenciais de atendimento">
                <li>Reunião completa, sem custo</li>
                <li>Migração gratuita</li>
                <li>Resposta humana em até 5 min</li>
              </ul>
            </div>

            <ProductScreen
              src={dashboard}
              alt="Dashboard do MoneySystem com agenda, clientes, produtos, pedidos e indicadores financeiros"
              sizes="(max-width: 820px) 94vw, (max-width: 1248px) 64vw, calc(50vw + 150px)"
              preload
              caption="A informação acompanha você onde o trabalho acontece."
              className="home-hero__visual"
            />
          </div>
        </section>

        <section className="home-problem section">
          <div className="container home-problem__grid">
            <SectionHeading
              title="O problema não é falta de esforço. É informação espalhada."
              description={
                <p>
                  Você vende, atende, compra, cobra e resolve. Mesmo assim, o
                  dia termina com perguntas que a empresa já deveria responder.
                </p>
              }
            />
            <div className="home-chaos-list">
              {painPoints.map((item) => (
                <article className="home-chaos-item" key={item.title}>
                  <p>{item.label}</p>
                  <h3>{item.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="home-flow section" id="como-funciona">
          <div className="container">
            <SectionHeading
              title="Você registra uma vez. O restante deixa de se perder pelo caminho."
              description={
                <p>
                  Uma parte da empresa atualiza a próxima. Menos repetição,
                  menos conferência e uma visão mais clara do resultado.
                </p>
              }
            />
            <div className="home-flow__line" aria-label="Fluxo conectado da operação">
              {connectedFlow.map(([number, title]) => (
                <article className="home-flow__step" key={title}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="home-product section">
          <div className="container">
            <SectionHeading
              title="Abra o sistema e encontre respostas — não mais trabalho."
              description={
                <p>
                  A tela reúne o que mudou, o que ficou pendente e o que merece
                  uma decisão. Cada informação aparece com um motivo.
                </p>
              }
            />
            <ProductAccordion items={productItems} />
            <p className="home-product__caption">Tela real do produto, sem ilustração genérica.</p>
          </div>
        </section>

        <section className="home-benefits section" id="recursos">
          <div className="container">
            <SectionHeading
              title="Menos dúvida no dia. Mais controle no fim do mês."
              description={
                <p>
                  O MoneySystem não adiciona mais uma tarefa à sua rotina. Ele
                  organiza o que sua empresa já faz.
                </p>
              }
            />
            <div className="home-benefits__grid">
              {benefits.map((benefit) => (
                <article className={`home-benefit${benefit.screen ? " home-benefit--screen" : ""}`} key={benefit.title}>
                  <div>
                    <h3><a href={benefit.href}>{benefit.title} <ArrowIcon /></a></h3>
                    <p>{benefit.text}</p>
                  </div>
                  {benefit.screen ? (
                    <ProductScreen
                      {...benefit.screen}
                      sizes={benefit.screen.src === indicators ? "220px" : "(max-width: 720px) 92vw, 620px"}
                    />
                  ) : null}
                </article>
              ))}
            </div>
            <a className="text-link home-benefits__more" href="/recursos">
              Ver todos os recursos explicados <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="home-migration section">
          <div className="container">
            <div className="home-migration__intro">
              <h2>Você muda de sistema. Seus dados e sua história vêm junto.</h2>
              <p>
                Nossa equipe prepara a mudança com você para a empresa continuar
                trabalhando com segurança.
              </p>
            </div>
            <div className="home-migration__steps">
              <article>
                <h3>Conhecemos sua operação.</h3>
                <p>
                  Uma reunião completa e sem custo apresenta o sistema de ponta
                  a ponta e responde às suas dúvidas.
                </p>
              </article>
              <article>
                <h3>Levamos o que já é seu.</h3>
                <p>
                  Na contratação, transferimos produtos, clientes e lançamentos
                  financeiros sem custo adicional.
                </p>
              </article>
              <article>
                <h3>Você fala com uma pessoa.</h3>
                <p>
                  O suporte é 100% humano e responde em até 5 minutos nos canais
                  e períodos informados pela equipe.
                </p>
                <p className="asset-placeholder">TODO-ASSET: foto e primeiro nome do suporte</p>
              </article>
            </div>
            <WhatsAppCta
              message={HOME_WHATSAPP_MESSAGE}
              className="button button--primary"
            >
              Agendar minha reunião sem custo
            </WhatsAppCta>
          </div>
        </section>

        <section className="home-segments section">
          <div className="container home-segments__grid">
            <SectionHeading
              title="Sua empresa tem um jeito próprio de funcionar. O sistema acompanha."
              description={
                <p>
                  Produtos, serviços ou distribuição: a organização se adapta à
                  rotina sem obrigar sua equipe a trabalhar de um jeito
                  artificial.
                </p>
              }
            />
            <div className="home-segments__list">
              {[
                {
                  label: "Automotivo",
                  href: "/solucoes/automotivo",
                  description: "Oficinas, autopeças, películas e PPF",
                },
                {
                  label: "Gráficas",
                  href: "/solucoes/graficas",
                  description: "Orçamentos, serviços e materiais",
                },
                {
                  label: "Lojas de móveis",
                  href: "/solucoes/lojas-de-moveis",
                  description: "Pedidos, estoque e recebimentos",
                },
                {
                  label: "Joalherias",
                  href: "/solucoes/joalherias",
                  description: "Produtos, clientes e vendas",
                },
                {
                  label: "Distribuidoras",
                  href: "/solucoes/distribuidoras",
                  description: "Pedidos, estoque, rotas e frota",
                },
                {
                  label: "Outros segmentos",
                  href: "/solucoes",
                  description: "Veja todas as soluções",
                },
              ].map((segment) => (
                <a className="home-segment" href={segment.href} key={segment.label}>
                  <h3>{segment.label}</h3>
                  <p>{segment.description}</p>
                  <ArrowIcon />
                </a>
              ))}
            </div>
          </div>

          <div className="container home-case">
            <div className="home-case__number">
              <strong>35</strong>
              <span>anos de história</span>
            </div>
            <div className="home-case__content">
              <h2>
                A LunarFilm modernizou a gestão sem ignorar a experiência
                construída no mercado.
              </h2>
              <p>
                Conheça a história de uma empresa consolidada que decidiu
                organizar a rotina com o MoneySystem.
              </p>
              <a
                className="text-link"
                href="/blog/2025-08-22-lunarfilm-35-anos-transformacao-gestao-moneysystem"
              >
                Ler a história da LunarFilm <ArrowIcon />
              </a>
            </div>
            <p className="asset-placeholder">TODO-ASSET: foto da loja ou equipe da LunarFilm</p>
          </div>
        </section>

        <section className="home-knowledge section">
          <div className="container">
            <div className="knowledge-section-heading">
              <div>
                <h2>Conhecimento para escolher um sistema com clareza.</h2>
              </div>
              <p>
                Guias diretos sobre ERP, gestão empresarial e os processos que
                precisam continuar conectados.
              </p>
            </div>
            <div className="home-knowledge__list">
              {guides.map(({ title, action, href, post }) => (
                <article key={href}>
                  <div>
                    <h2><a href={href}>{title}</a></h2>
                    <p>{post?.excerpt}</p>
                  </div>
                  <div className="home-knowledge__meta">
                    {post && href !== "/erp" ? <span>{readingMinutes(post)} min de leitura</span> : null}
                    <a className="text-link" href={href} aria-label={`${action} – ${title}`}><ArrowIcon /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pricing-section section" id="planos">
          <div className="container">
            <SectionHeading
              title="Escolha pelo momento da sua empresa."
              description={
                <p>
                  Todos incluem reunião completa sem custo, migração gratuita de
                  produtos, clientes e lançamentos financeiros e suporte humano.
                </p>
              }
            />
            <div className="pricing-grid">
              {plans.map((plan) => (
                <article
                  className={`plan-card${plan.featured ? " plan-card--featured" : ""}`}
                  key={plan.name}
                >
                  <div className="plan-card__top">
                    <div>
                      <h3>{plan.name}</h3>
                      {plan.badge ? <span>{plan.badge}</span> : null}
                    </div>
                    {plan.mony ? <small>Inclui Mony</small> : null}
                  </div>
                  <p className="plan-card__description">{plan.description}</p>
                  <p className="plan-card__price">
                    <strong>{plan.price}</strong>
                    <span>{plan.suffix}</span>
                  </p>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <WhatsAppCta
                    message={`Olá! Quero conhecer o plano ${plan.name} do MoneySystem e agendar uma reunião sem custo.`}
                    className={
                      plan.featured
                        ? "button button--primary button--full"
                        : "button button--secondary button--full"
                    }
                  >
                    {plan.name === "Distribuidoras"
                      ? "Conversar sobre Distribuidoras"
                      : `Conversar sobre o ${plan.name}`}
                  </WhatsAppCta>
                </article>
              ))}
              <article className="plan-card plan-card--custom">
                <div>
                  <p className="plan-card__project-label">Projeto customizado</p>
                  <h3>Quando a operação precisa de uma configuração própria.</h3>
                  <p>
                    Funcionalidades exclusivas, infraestrutura dedicada,
                    consultoria, transferência de dados e acompanhamento de
                    implantação.
                  </p>
                </div>
                <div>
                  <strong>Sob consulta</strong>
                  <WhatsAppCta
                    message="Olá! Quero conversar sobre um projeto customizado do MoneySystem."
                    className="button button--light"
                  >
                    Conversar sobre o projeto
                  </WhatsAppCta>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="faq-section section">
          <div className="container faq-section__grid">
            <SectionHeading
              title="Respostas diretas. Sem letra pequena."
              description={
                <p>
                  Se sua dúvida for específica, uma pessoa da nossa equipe
                  responde em até 5 minutos.
                </p>
              }
            />
            <div className="faq-list">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    <span>{faq.question}</span>
                    <span className="disclosure-symbol" aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="home-final section">
          <div className="container home-final__inner">
            <div>
              <h2>Você cuida do negócio. O MoneySystem coloca a rotina em ordem.</h2>
              <p>Conheça o sistema, tire suas dúvidas e veja como mudar sem recadastrar tudo.</p>
              <WhatsAppCta message={HOME_WHATSAPP_MESSAGE}>
                Quero conhecer o MoneySystem
              </WhatsAppCta>
              <p className="home-final__proof">Reunião sem custo · Atendimento humano</p>
            </div>
            <figure className="home-conversation">
              <figcaption>WhatsApp</figcaption>
              <blockquote><p>{HOME_WHATSAPP_MESSAGE}</p></blockquote>
              <p>Resposta humana em até 5 min nos canais e períodos informados.</p>
            </figure>
          </div>
        </section>
      </main>
      <SiteFooter />

      <JsonLd
        data={combineSchemaGraphs(
          webPageSchema({
            path: "/",
            name: "MoneySystem — O sistema que coloca sua empresa em ordem",
            description:
              "ERP brasileiro para organizar financeiro, estoque, vendas, notas fiscais, serviços, clientes e equipe.",
          }),
          {
            "@context": "https://schema.org",
            "@type": ["SoftwareApplication", "WebApplication"],
            "@id": SOFTWARE_ID,
            name: "MoneySystem",
            url: absoluteUrl("/"),
            applicationCategory: "BusinessApplication",
            applicationSubCategory: "ERP e sistema de gestão empresarial",
            operatingSystem: "Web",
            inLanguage: "pt-BR",
            description:
              "ERP brasileiro e sistema online de gestão empresarial para organizar financeiro, estoque, vendas, notas fiscais, serviços, clientes e equipe.",
            provider: { "@id": ORGANIZATION_ID },
            screenshot: {
              "@type": "ImageObject",
              url: absoluteUrl("/images/dashboard-devices.png"),
              contentUrl: absoluteUrl("/images/dashboard-devices.png"),
              caption:
                "Dashboard do MoneySystem em um notebook e em um celular.",
            },
            featureList: [
              "Controle financeiro e DRE",
              "Controle de estoque",
              "Vendas e clientes",
              "Emissão de notas fiscais",
              "Ordens de serviço e agenda",
              "Gestão de equipe",
            ],
            offers: plans.map((plan) => ({
              "@type": "Offer",
              name: `Plano ${plan.name}`,
              priceCurrency: "BRL",
              price: plan.price.replace(/\D/g, ""),
              url: absoluteUrl("/#planos"),
            })),
          },
          faqSchema("/", faqs),
        )}
      />
    </>
  );
}
